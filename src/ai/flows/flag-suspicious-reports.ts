'use server';

/**
 * @fileOverview This file contains the Genkit flow for flagging suspicious incident reports.
 *
 * It includes:
 * - `flagSuspiciousReport`: A function that takes an incident report as input and returns a boolean indicating whether the report is suspicious.
 * - `FlagSuspiciousReportInput`: The input type for the `flagSuspiciousReport` function.
 * - `FlagSuspiciousReportOutput`: The output type for the `flagSuspiciousReport` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FlagSuspiciousReportInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      'A photo related to the incident, as a data URI that must include a MIME type and use Base64 encoding. Expected format: data:<mimetype>;base64,<encoded_data>.'
    ),
  description: z.string().describe('The description of the incident report.'),
  category: z.string().describe('The category of the incident (e.g., cutting, pollution, reclamation).'),
  location: z.string().describe('The GPS location of the incident.'),
  reportId: z.string().describe('The unique identifier of the incident report.'),
});

export type FlagSuspiciousReportInput = z.infer<typeof FlagSuspiciousReportInputSchema>;

const FlagSuspiciousReportOutputSchema = z.object({
  isSuspicious: z.boolean().describe('Whether the incident report is potentially suspicious.'),
  reason: z.string().optional().describe('The reason why the report is flagged as suspicious.'),
});

export type FlagSuspiciousReportOutput = z.infer<typeof FlagSuspiciousReportOutputSchema>;

export async function flagSuspiciousReport(input: FlagSuspiciousReportInput): Promise<FlagSuspiciousReportOutput> {
  return flagSuspiciousReportFlow(input);
}

const prompt = ai.definePrompt({
  name: 'flagSuspiciousReportPrompt',
  input: {schema: FlagSuspiciousReportInputSchema},
  output: {schema: FlagSuspiciousReportOutputSchema},
  prompt: `You are an AI assistant designed to detect suspicious or duplicate incident reports related to mangrove conservation.

  Analyze the following incident report and determine if it is potentially suspicious based on the provided information. Consider factors such as inconsistencies between the photo, description, category, and location, as well as potential duplication with existing reports.

  Report ID: {{{reportId}}}
  Category: {{{category}}}
  Description: {{{description}}}
  Location: {{{location}}}
  Photo: {{media url=photoDataUri}}

  Respond with whether the report is suspicious, and the reason why if it is suspicious. If it is not suspicious, isSuspicious should be false, and the reason should be blank.
  Make sure the output matches the schema.
  `,
});

const flagSuspiciousReportFlow = ai.defineFlow(
  {
    name: 'flagSuspiciousReportFlow',
    inputSchema: FlagSuspiciousReportInputSchema,
    outputSchema: FlagSuspiciousReportOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
