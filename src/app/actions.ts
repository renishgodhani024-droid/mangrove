'use server';

import { z } from 'zod';
import { validateMangrovePhoto, ValidateMangrovePhotoOutput } from '@/ai/flows/validate-mangrove-photo';

const ReportSchema = z.object({
  description: z.string().min(10),
  category: z.string().nonempty(),
  photo: z
    .instanceof(File)
    .refine(file => file.size > 0, 'Photo is required.')
    .refine(file => file.type.startsWith('image/'), 'Must be an image file.'),
});

type SubmissionState = {
  validation?: ValidateMangrovePhotoOutput;
  error?: string;
};

export async function submitReport(formData: FormData): Promise<SubmissionState> {
  const rawFormData = {
    description: formData.get('description'),
    category: formData.get('category'),
    photo: formData.get('photo'),
  };

  const validationResult = ReportSchema.safeParse(rawFormData);

  if (!validationResult.success) {
    return {
      error: validationResult.error.flatten().fieldErrors.photo?.[0] ?? 'Invalid form data.',
    };
  }

  const { photo, description } = validationResult.data;

  try {
    const bytes = await photo.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const photoDataUri = `data:${photo.type};base64,${buffer.toString('base64')}`;

    const aiValidationResult = await validateMangrovePhoto({
      photoDataUri,
      incidentDescription: description,
    });
    
    if (aiValidationResult.isSuspicious) {
        return {
            validation: aiValidationResult,
            error: "AI analysis flagged this report as suspicious. Please review your submission."
        }
    }

    // Here you would typically save the report to a database
    // For now, we just return the successful validation.

    return { validation: aiValidationResult };
  } catch (e) {
    console.error(e);
    const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred during submission.';
    return {
      error: `An unexpected error occurred. ${errorMessage}`,
    };
  }
}
