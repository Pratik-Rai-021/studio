'use server';
/**
 * @fileOverview Implements call masking and breach detection for user-vendor communications.
 *
 * - analyzeCommunication - Analyzes communication for potential breaches of contact policy.
 * - AnalyzeCommunicationInput - The input type for the analyzeCommunication function.
 * - AnalyzeCommunicationOutput - The return type for the analyzeCommunication function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeCommunicationInputSchema = z.object({
  communicationText: z
    .string()
    .describe('The text of the communication between user and vendor.'),
});

export type AnalyzeCommunicationInput = z.infer<typeof AnalyzeCommunicationInputSchema>;

const AnalyzeCommunicationOutputSchema = z.object({
  breachDetected: z.boolean().describe('Whether a breach of contact policy is detected.'),
  warningMessage: z.string().describe('A warning message to display to the user/vendor if a breach is detected.'),
});

export type AnalyzeCommunicationOutput = z.infer<typeof AnalyzeCommunicationOutputSchema>;

export async function analyzeCommunication(
  input: AnalyzeCommunicationInput
): Promise<AnalyzeCommunicationOutput> {
  return analyzeCommunicationFlow(input);
}

const analyzeCommunicationPrompt = ai.definePrompt({
  name: 'analyzeCommunicationPrompt',
  input: {schema: AnalyzeCommunicationInputSchema},
  output: {schema: AnalyzeCommunicationOutputSchema},
  prompt: `You are an AI assistant specialized in detecting potential breaches of contact policy between users and vendors on an event booking platform.

  Your task is to analyze the following communication text and determine if there is any attempt to share personal contact information or bypass the platform's communication channels.

  Communication Text: {{{communicationText}}}

  Specifically, look for patterns such as:
  - Sharing phone numbers, email addresses, or social media handles.
  - Requests to communicate outside the platform (e.g., "WhatsApp me directly at...").
  - Explicit mentions of personal contact information (e.g., "My personal phone number is...").

  Based on your analysis, set the breachDetected field to true if a breach is detected, and provide a relevant warning message in the warningMessage field. If no breach is detected, set breachDetected to false and provide an empty warningMessage.

  Example 1: breachDetected: true, warningMessage: "Sharing personal contact information is against our policy. Please keep all communication within the platform."
  Example 2: breachDetected: false, warningMessage: ""

  Ensure that the output is a valid JSON object and that the breachDetected field is a boolean value and warningMessage is a string.
`,
});

const analyzeCommunicationFlow = ai.defineFlow(
  {
    name: 'analyzeCommunicationFlow',
    inputSchema: AnalyzeCommunicationInputSchema,
    outputSchema: AnalyzeCommunicationOutputSchema,
  },
  async input => {
    const {output} = await analyzeCommunicationPrompt(input);
    return output!;
  }
);
