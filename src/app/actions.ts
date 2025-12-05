
'use server';

import { suggestViableProductNiches } from '@/ai/flows/suggest-viable-product-niches';
import { performRegulatoryComplianceAudit } from '@/ai/flows/perform-regulatory-compliance-audit';
import { adminDb as db } from '@/lib/firebase-admin';
import { revalidatePath } from 'next/cache';
import type { FbiaWorkflow, Niche, ComplianceAudit } from '@/lib/types';
import { FieldValue } from 'firebase-admin/firestore';
import { randomBytes } from 'crypto';

const getWorkflowDoc = (userId: string, workflowId: string) => {
  if (!db) {
    throw new Error('Firebase Admin SDK not initialized.');
  }
  return db.collection('users').doc(userId).collection('fba_investments').doc(workflowId);
}

export async function createAndRunNicheAnalysis(
  userId: string,
  projectName: string,
  tags: string[]
): Promise<{ id: string } | { error: string }> {
  if (!userId) {
    return { error: 'User not authenticated' };
  }
  if (!projectName.trim()) {
    return { error: 'Project name is required' };
  }
  if (!db) {
    console.error('Firebase Admin SDK not initialized. Cannot create workflow.');
    return { error: 'Failed to connect to the database. Please check server configuration.' };
  }

  let newWorkflowRef;
  try {
    newWorkflowRef = db.collection('users').doc(userId).collection('fba_investments').doc();
    const initialWorkflow: Partial<FbiaWorkflow> = {
      userId,
      projectName,
      stage: 'NICHE_IDENTIFICATION',
      status: 'running',
      createdAt: FieldValue.serverTimestamp() as any,
      updatedAt: FieldValue.serverTimestamp() as any,
      tags: tags,
    };
    await newWorkflowRef.set(initialWorkflow);
  } catch (error: any) {
    console.error('Error creating initial workflow document:', error);
    return { error: 'Failed to create workflow project in database. ' + error.message };
  }

  const workflowId = newWorkflowRef.id;

  // Run AI in the background, don't await it here to return quickly to the user
  (async () => {
    try {
      const nicheAnalysis = await suggestViableProductNiches({
        marketTrends: 'Current e-commerce market trends for Amazon FBA, focusing on low-competition, high-demand product categories.',
      });

      if (!nicheAnalysis || !nicheAnalysis.niches || nicheAnalysis.niches.length === 0) {
        throw new Error("AI failed to generate any niches.");
      }

      await newWorkflowRef.update({
        nicheAnalysis,
        status: 'completed',
        stage: 'NICHE_IDENTIFICATION', // Explicitly stay on this stage
        updatedAt: FieldValue.serverTimestamp(),
      });
    } catch (e: any) {
      console.error('Error running niche analysis:', e);
      const errorMessage = e.message || 'An unknown error occurred during niche analysis.';
      await newWorkflowRef.update({
        status: 'error',
        errorMessage: `AI analysis failed: ${errorMessage}`,
        updatedAt: FieldValue.serverTimestamp(),
      });
    } finally {
      revalidatePath('/');
      revalidatePath(`/dashboard`); // Also revalidate the dashboard page
      revalidatePath('/community');
    }
  })();
  
  revalidatePath('/');
  revalidatePath(`/dashboard`);
  revalidatePath('/community');
  return { id: workflowId };
}


export async function selectNiche(
  userId: string,
  workflowId: string,
  niche: Niche
): Promise<void | { error: string }> {
  if (!userId) {
    return { error: 'User not authenticated' };
  }

  try {
    const workflowDoc = getWorkflowDoc(userId, workflowId);
    await workflowDoc.update({
      selectedNiche: niche,
      stage: 'COMPLIANCE_ANALYSIS',
      status: 'idle',
      updatedAt: FieldValue.serverTimestamp(),
    });
    revalidatePath('/');
     revalidatePath(`/dashboard`);
     revalidatePath('/community');
  } catch (error) {
    console.error('Error selecting niche:', error);
    return { error: 'Failed to select niche.' };
  }
}


type ComplianceAuditInput = {
  productName: string;
  productCategory: string;
  targetCountry: string;
};

export async function runComplianceAudit(
  userId: string,
  workflowId: string,
  data: ComplianceAuditInput
): Promise<void | { error: string }> {
   if (!userId) {
    return { error: 'User not authenticated' };
  }

  const workflowDoc = getWorkflowDoc(userId, workflowId);
  try {
    await workflowDoc.update({
      status: 'running',
      updatedAt: FieldValue.serverTimestamp(),
    });
    revalidatePath('/');
    revalidatePath(`/dashboard`);
    revalidatePath('/community');
    
    // Run AI in the background
     (async () => {
      try {
        const complianceAudit = await performRegulatoryComplianceAudit(data);
        await workflowDoc.update({
          complianceAudit,
          status: 'completed',
          stage: 'SOURCING_LOGISTICS', // Move to next placeholder stage
          updatedAt: FieldValue.serverTimestamp(),
        });
      } catch (e: any) {
        console.error('Error running compliance audit:', e);
        const errorMessage = e.message || 'An unknown error occurred during the compliance audit.';
        await workflowDoc.update({
          status: 'error',
          errorMessage: `Compliance audit failed: ${errorMessage}`,
          updatedAt: FieldValue.serverTimestamp(),
        });
      } finally {
        revalidatePath('/');
        revalidatePath(`/dashboard`);
        revalidatePath('/community');
      }
    })();

  } catch (error) {
    console.error('Error starting compliance audit:', error);
    return { error: 'Failed to start compliance audit.' };
  }
}

export async function deleteWorkflow(
  userId: string,
  workflowId: string,
): Promise<void | { error: string }> {
  if (!userId) {
    return { error: 'User not authenticated' };
  }
  try {
    const workflowDoc = getWorkflowDoc(userId, workflowId);
    await workflowDoc.delete();
    revalidatePath('/');
    revalidatePath(`/dashboard`);
    revalidatePath('/community');
  } catch (error) {
    console.error('Error deleting workflow:', error);
    return { error: 'Failed to delete workflow.' };
  }
}

export async function generateAmazonAuthUrl(
  userId: string
): Promise<{ url: string } | { error: string }> {
  if (!userId) {
    return { error: 'User not authenticated.' };
  }
  if (!db) {
    console.error('Firebase Admin SDK not initialized. Cannot generate Amazon Auth URL.');
    return { error: 'Failed to connect to the database. Please check server configuration.' };
  }

  const { AMAZON_APP_ID, AMAZON_REDIRECT_URI } = process.env;

  if (!AMAZON_APP_ID || !AMAZON_REDIRECT_URI) {
    console.error('Amazon application environment variables are not set.');
    return { error: 'The Amazon integration is not configured correctly on the server. Please contact support.' };
  }

  // Generate a secure, random state value to prevent CSRF attacks
  const state = randomBytes(16).toString('hex');

  try {
    // Store the state in Firestore to verify it on the callback
    const stateRef = db.collection('users').doc(userId).collection('amazonAuth').doc(state);
    await stateRef.set({
      userId: userId,
      createdAt: FieldValue.serverTimestamp(),
    });

    const params = new URLSearchParams({
      application_id: AMAZON_APP_ID,
      state: state,
      redirect_uri: AMAZON_REDIRECT_URI,
      // 'sellingpartnerapi::migration' is a common scope for apps that need to migrate from MWS
      // 'sellingpartnerapi::notifications' allows access to notifications API
      scope: 'sellingpartnerapi::migration sellingpartnerapi::notifications',
      version: 'beta', // Use 'beta' for the standard authorization flow
    });

    const authorizationUrl = `https://sellercentral.amazon.com/apps/authorize/consent?${params.toString()}`;

    return { url: authorizationUrl };

  } catch (error: any) {
    console.error('Error generating Amazon Auth URL:', error);
    return { error: 'Could not initiate connection with Amazon.' };
  }
}


/**
 * Placeholder for a secure, callable server action to get advice from the AI Advisor.
 * @param userId The authenticated user's ID.
 * @param queryText The question for the AI advisor.
 * @returns A promise that resolves with the AI's response.
 */
export async function callAIAdvisor(
    userId: string,
    queryText: string
): Promise<{ reply?: string; error?: string }> {
    if (!userId) {
        return { error: 'User not authenticated.' };
    }

    if (!queryText.trim()) {
        return { error: 'Query cannot be empty.' };
    }

    console.log(`User ${userId} is asking the AI Advisor: "${queryText}"`);

    // In a real implementation, this would:
    // 1. Fetch relevant user data (e.g., past workflows, performance metrics) to provide context.
    // 2. Call a specialized Genkit flow designed for FBA advising.
    // 3. The flow would use the context and the query to generate a personalized response.
    // 4. Optionally, log the interaction for auditing and improvement.

    // For now, we'll return a simulated response.
    try {
        // Simulate an async operation
        await new Promise(resolve => setTimeout(resolve, 1500));

        const simulatedReply = `Based on your query about "${queryText}", I recommend focusing on improving your product listing's SEO with relevant keywords. We can analyze your current listing if you'd like.`;

        return { reply: simulatedReply };

    } catch (error: any) {
        console.error("Error calling AI Advisor:", error);
        return { error: "Sorry, I was unable to process your request at this time." };
    }
}
