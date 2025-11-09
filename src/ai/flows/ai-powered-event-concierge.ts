'use server';

/**
 * @fileOverview An AI-powered event concierge flow that recommends vendors and event packages based on user preferences.
 *
 * - aiPoweredEventConcierge - A function that handles the event concierge process.
 * - AIPoweredEventConciergeInput - The input type for the aiPoweredEventConcierge function.
 * - AIPoweredEventConciergeOutput - The return type for the aiPoweredEventConcierge function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIPoweredEventConciergeInputSchema = z.object({
  requirements: z.string().describe('The user specified requirements for the event.'),
  preferences: z.string().describe('The user specified preferences for the event.'),
  constraints: z.string().describe('The user specified constraints for the event, such as budget or location.'),
});
export type AIPoweredEventConciergeInput = z.infer<typeof AIPoweredEventConciergeInputSchema>;

const AIPoweredEventConciergeOutputSchema = z.object({
  recommendations: z.string().describe('The AI-powered recommendations for vendors and event packages.'),
});
export type AIPoweredEventConciergeOutput = z.infer<typeof AIPoweredEventConciergeOutputSchema>;

export async function aiPoweredEventConcierge(input: AIPoweredEventConciergeInput): Promise<AIPoweredEventConciergeOutput> {
  return aiPoweredEventConciergeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiPoweredEventConciergePrompt',
  input: {schema: AIPoweredEventConciergeInputSchema},
  output: {schema: AIPoweredEventConciergeOutputSchema},
  prompt: `You are an AI-powered event concierge that provides intelligent recommendations for vendors and event packages based on user requirements, preferences, and constraints.

  Requirements: {{{requirements}}}
  Preferences: {{{preferences}}}
  Constraints: {{{constraints}}}

  Consider data on vendor ratings, pricing, availability, and past user feedback to generate personalized recommendations. Allow the user to fine-tune their needs and refine the results dynamically.
  Provide a detailed recommendation, listing at least 3 vendors.
  `,
});

const aiPoweredEventConciergeFlow = ai.defineFlow(
  {
    name: 'aiPoweredEventConciergeFlow',
    inputSchema: AIPoweredEventConciergeInputSchema,
    outputSchema: AIPoweredEventConciergeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
