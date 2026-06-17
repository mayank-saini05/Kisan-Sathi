'use server';
/**
 * @fileOverview An AI assistant flow for farmers to get advice on farming problems.
 *
 * - farmerAiAssistant - A function that handles farmer questions and provides expert advice.
 * - FarmerAIInput - The input type for the farmerAiAssistant function.
 * - FarmerAIOutput - The return type for the farmerAiAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FarmerAIInputSchema = z
  .string()
  .describe(
    "The farmer's question about farming problems, crop diseases, or pest management."
  );
export type FarmerAIInput = z.infer<typeof FarmerAIInputSchema>;

const FarmerAIOutputSchema = z
  .string()
  .describe("The AI's relevant and localized advice to the farmer's question.");
export type FarmerAIOutput = z.infer<typeof FarmerAIOutputSchema>;

export async function farmerAiAssistant(input: FarmerAIInput): Promise<FarmerAIOutput> {
  return farmerAIAssistantFlow(input);
}

const farmerAIPrompt = ai.definePrompt({
  name: 'farmerAIPrompt',
  input: {schema: FarmerAIInputSchema},
  output: {schema: FarmerAIOutputSchema},
  prompt: `You are an expert farming assistant named Kisan Saathi, providing localized and relevant advice to farmers.
Your goal is to help farmers with their specific problems, especially regarding crop diseases and pest management.
Answer the following question from the farmer:

Question: {{{input}}}`,
});

const farmerAIAssistantFlow = ai.defineFlow(
  {
    name: 'farmerAIAssistantFlow',
    inputSchema: FarmerAIInputSchema,
    outputSchema: FarmerAIOutputSchema,
  },
  async input => {
    const {output} = await farmerAIPrompt(input);
    return output!;
  }
);
