'use server';

/**
 * @fileOverview This file defines a Genkit flow for suggesting viable product niches for an Amazon FBA seller.
 *
 * The flow analyzes market trends and proposes three distinct, viable, low-risk niches.
 * It exports:
 *   - `suggestViableProductNiches`: The main function to trigger the niche suggestion flow.
 *   - `SuggestViableProductNichesInput`: The TypeScript type definition for the input to the flow.
 *   - `SuggestViableProductNichesOutput`: The TypeScript type definition for the output of the flow.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Define the input schema
const SuggestViableProductNichesInputSchema = z.object({
  marketTrends: z
    .string()
    .describe(
      'Description of current market trends, obtained via Google Search grounding.'
    ),
});
export type SuggestViableProductNichesInput = z.infer<
  typeof SuggestViableProductNichesInputSchema
>;

// Define the output schema
const SuggestViableProductNichesOutputSchema = z.object({
  niches: z.array(
    z.object({
      nicheName: z.string().describe('The name of the product niche.'),
      riskScore: z
        .number()
        .describe(
          'A numerical score (0-100) indicating the risk associated with this niche (lower is better).' // Consider refining the score description
        ),
      description: z
        .string()
        .describe('A brief description of the niche and its potential.'),
    })
  ).describe('An array of three distinct, viable, low-risk product niches.'),
});
export type SuggestViableProductNichesOutput = z.infer<
  typeof SuggestViableProductNichesOutputSchema
>;

// Exported function to call the flow
export async function suggestViableProductNiches(
  input: SuggestViableProductNichesInput
): Promise<SuggestViableProductNichesOutput> {
  return suggestViableProductNichesFlow(input);
}

const nicheSuggestionPrompt = ai.definePrompt({
  name: 'nicheSuggestionPrompt',
  input: {schema: SuggestViableProductNichesInputSchema},
  output: {schema: SuggestViableProductNichesOutputSchema},
  prompt: `You are an expert in identifying profitable product niches for Amazon FBA sellers.

Analyze the following market trends using your search tool and propose three distinct, viable, low-risk niches for a new FBA seller.

Format your response as a JSON object conforming to the output schema.

Market Trends to analyze: {{{marketTrends}}}

Ensure that the niches are distinct and offer a good balance of profitability and low risk for new sellers.
`,
  model: 'googleai/gemini-1.5-pro-latest',
  tools: [ai.googleSearch],
  config: {
    responseMimeType: 'application/json',
  },
});

// Define the Genkit flow
const suggestViableProductNichesFlow = ai.defineFlow(
  {
    name: 'suggestViableProductNichesFlow',
    inputSchema: SuggestViableProductNichesInputSchema,
    outputSchema: SuggestViableProductNichesOutputSchema,
  },
  async input => {
    const {output} = await nicheSuggestionPrompt(input);
    return output!;
  }
);
