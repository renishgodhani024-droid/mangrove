'use server';

/**
 * @fileOverview Validates mangrove photos using AI to detect mangrove presence or pollution.
 *
 * - validateMangrovePhoto - A function that validates the mangrove photo.
 * - ValidateMangrovePhotoInput - The input type for the validateMangrovePhoto function.
 * - ValidateMangrovePhotoOutput - The return type for the validateMangrovePhoto function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ValidateMangrovePhotoInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of the incident, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  incidentDescription: z
    .string()
    .describe('A short description of the incident being reported.'),
});
export type ValidateMangrovePhotoInput = z.infer<typeof ValidateMangrovePhotoInputSchema>;

const ValidateMangrovePhotoOutputSchema = z.object({
  mangrovePresenceConfidence: z
    .number()
    .describe(
      'A number between 0 and 1 indicating the confidence that mangroves are present in the photo.'
    ),
  pollutionDetectedConfidence: z
    .number()
    .describe(
      'A number between 0 and 1 indicating the confidence that pollution is present in the photo.'
    ),
  isSuspicious: z
    .boolean()
    .describe(
      'A boolean indicating whether the photo or description is suspicious and requires further review.'
    ),
});
export type ValidateMangrovePhotoOutput = z.infer<typeof ValidateMangrovePhotoOutputSchema>;

export async function validateMangrovePhoto(
  input: ValidateMangrovePhotoInput
): Promise<ValidateMangrovePhotoOutput> {
  return validateMangrovePhotoFlow(input);
}

const validateMangrovePhotoPrompt = ai.definePrompt({
  name: 'validateMangrovePhotoPrompt',
  input: {schema: ValidateMangrovePhotoInputSchema},
  output: {schema: ValidateMangrovePhotoOutputSchema},
  prompt: `You are an AI assistant that validates photos of mangrove incidents.

You will analyze the photo and description provided by the user to determine the following:

- mangrovePresenceConfidence:  The confidence level (0 to 1) that the photo contains mangroves.
- pollutionDetectedConfidence: The confidence level (0 to 1) that the photo contains pollution.
- isSuspicious:  Whether the report is suspicious or not.  A report is suspicious if it contains conflicting information (e.g. user says there is no pollution but the photo clearly shows pollution, or the photo does not appear to match the description).

Description: {{{incidentDescription}}}
Photo: {{media url=photoDataUri}}

Please output your analysis as a JSON object.`,
});

const validateMangrovePhotoFlow = ai.defineFlow(
  {
    name: 'validateMangrovePhotoFlow',
    inputSchema: ValidateMangrovePhotoInputSchema,
    outputSchema: ValidateMangrovePhotoOutputSchema,
  },
  async input => {
    const {output} = await validateMangrovePhotoPrompt(input);
    return output!;
  }
);
