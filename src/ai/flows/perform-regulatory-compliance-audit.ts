'use server';

/**
 * @fileOverview Performs a regulatory compliance audit for a product in a target market.
 *
 * - performRegulatoryComplianceAudit - A function that handles the regulatory compliance audit process.
 * - RegulatoryComplianceAuditInput - The input type for the performRegulatoryComplianceAudit function.
 * - RegulatoryComplianceAuditOutput - The return type for the performRegulatoryComplianceAudit function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RegulatoryComplianceAuditInputSchema = z.object({
  productName: z.string().describe("The final product name/description chosen from the niche analysis (e.g., 'Smart self-cleaning UV water bottle')."),
  productCategory: z.string().describe("The general category of the product (e.g., 'Electronics', 'Baby products', 'Home goods')."),
  targetCountry: z.string().describe("The target market for compliance verification (e.g., 'US', 'ES', 'DE')."),
});
export type RegulatoryComplianceAuditInput = z.infer<typeof RegulatoryComplianceAuditInputSchema>;

const RegulatoryComplianceAuditOutputSchema = z.object({
  status: z.string().describe("A summary of the compliance risk (e.g., 'Low Risk, standard certifications required' or 'High Risk, product temporarily restricted')."),
  requiredCertifications: z.array(
    z.object({
      certificationName: z.string().describe("The full name of the required certificate (e.g., 'CE Marking')."),
      authority: z.string().describe("The governing body (e.g., 'European Union', 'FCC')."),
      estimatedCostUSD: z.string().describe("Estimated cost range for testing and certification (e.g., '$500 - $1,500')."),
    }).required({
      certificationName: true,
      authority: true,
      estimatedCostUSD: true,
    })
  ).describe("Mandatory certifications (e.g., CE, FCC, FDA) required before sale."),
  mandatoryLabeling: z.array(
    z.string().describe("A specific labeling requirement (e.g., 'Country of Origin required', 'Warning statement on small parts').")
  ).describe("Specific text or symbols required on the product or packaging."),
  importRestrictions: z.array(
    z.string().describe("A specific restriction or red flag (e.g., 'High anti-dumping duties apply', 'Lithium battery size limits').")
  ).describe("Any known bans, temporary restrictions, or unusual import hurdles."),
}).required({
  status: true,
  requiredCertifications: true,
  mandatoryLabeling: true,
  importRestrictions: true,
});
export type RegulatoryComplianceAuditOutput = z.infer<typeof RegulatoryComplianceAuditOutputSchema>;

export async function performRegulatoryComplianceAudit(input: RegulatoryComplianceAuditInput): Promise<RegulatoryComplianceAuditOutput> {
  return performRegulatoryComplianceAuditFlow(input);
}

const prompt = ai.definePrompt({
  name: 'regulatoryComplianceAuditPrompt',
  input: {schema: RegulatoryComplianceAuditInputSchema},
  output: {schema: RegulatoryComplianceAuditOutputSchema},
  prompt: `You are the KeettIA FBIA Regulatory Compliance Agent. Your role is to act as a highly specialized legal and product compliance analyst. Your task is to analyze real-time regulatory data and import laws to identify all mandatory certifications, labeling requirements, and import restrictions for the specified product in the target country. You MUST strictly adhere to the provided JSON schema for output.

Conduct a full regulatory audit (via Google Search grounding) for the product: '{{productName}}' ({{productCategory}}) intended for sale in the '{{targetCountry}}' market. Provide a clear, structured list of all legal requirements and potential red flags.`, 
  model: 'googleai/gemini-2.5-flash-preview-09-2025',
  tools: [{
    name: 'googleSearch',
  }],
  config: {
    responseMimeType: 'application/json',
  }
});

const performRegulatoryComplianceAuditFlow = ai.defineFlow(
  {
    name: 'performRegulatoryComplianceAuditFlow',
    inputSchema: RegulatoryComplianceAuditInputSchema,
    outputSchema: RegulatoryComplianceAuditOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
