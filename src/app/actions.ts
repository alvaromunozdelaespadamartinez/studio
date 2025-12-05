'use server';

import { suggestViableProductNiches } from '@/ai/flows/suggest-viable-product-niches';
import { performRegulatoryComplianceAudit } from '@/ai/flows/perform-regulatory-compliance-audit';
import { db } from '@/lib/firebase-admin';
import { revalidatePath } from 'next/cache';
import type { FbiaWorkflow, Niche, ComplianceAudit } from '@/lib/types';
import { FieldValue } from 'firebase-admin/firestore';

const getWorkflowDoc = (userId: string, workflowId: string) => {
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

  try {
    const newWorkflowRef = db.collection('users').doc(userId).collection('fba_investments').doc();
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

    const workflowId = newWorkflowRef.id;

    // Run AI in the background, don't await it here to return quickly to the user
    (async () => {
      try {
        const nicheAnalysis = await suggestViableProductNiches({
          marketTrends: 'Current e-commerce market trends for Amazon FBA, focusing on low-competition, high-demand product categories.',
        });
        await newWorkflowRef.update({
          nicheAnalysis,
          status: 'completed',
          stage: 'NICHE_IDENTIFICATION', // Explicitly stay on this stage
          updatedAt: FieldValue.serverTimestamp(),
        });
      } catch (e) {
        console.error('Error running niche analysis:', e);
        await newWorkflowRef.update({
          status: 'error',
          errorMessage: 'Failed to generate niches. Please try again.',
          updatedAt: FieldValue.serverTimestamp(),
        });
      } finally {
        revalidatePath('/');
      }
    })();
    
    revalidatePath('/');
    return { id: workflowId };
  } catch (error) {
    console.error('Error creating workflow:', error);
    return { error: 'Failed to create workflow.' };
  }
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

  try {
    const workflowDoc = getWorkflowDoc(userId, workflowId);
    await workflowDoc.update({
      status: 'running',
      updatedAt: FieldValue.serverTimestamp(),
    });
    revalidatePath('/');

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
      } catch (e) {
        console.error('Error running compliance audit:', e);
        await workflowDoc.update({
          status: 'error',
          errorMessage: 'Failed to run compliance audit. Please try again.',
          updatedAt: FieldValue.serverTimestamp(),
        });
      } finally {
        revalidatePath('/');
      }
    })();

  } catch (error) {
    console.error('Error running compliance audit:', error);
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
  } catch (error) {
    console.error('Error deleting workflow:', error);
    return { error: 'Failed to delete workflow.' };
  }
}
