'use server';
/**
 * @fileOverview AI-powered image generation for property listings.
 *
 * - generatePlaceholderImage - A function that generates a placeholder image for a property listing based on a textual description.
 * - GeneratePlaceholderImageInput - The input type for the generatePlaceholderImage function.
 * - GeneratePlaceholderImageOutput - The return type for the generatePlaceholderImage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePlaceholderImageInputSchema = z.object({
  description: z.string().describe('A textual description of the property for which to generate a placeholder image.'),
});
export type GeneratePlaceholderImageInput = z.infer<typeof GeneratePlaceholderImageInputSchema>;

const GeneratePlaceholderImageOutputSchema = z.object({
  imageDataUri: z.string().describe('The generated placeholder image as a data URI.'),
});
export type GeneratePlaceholderImageOutput = z.infer<typeof GeneratePlaceholderImageOutputSchema>;

export async function generatePlaceholderImage(input: GeneratePlaceholderImageInput): Promise<GeneratePlaceholderImageOutput> {
  return generatePlaceholderImageFlow(input);
}

const generatePlaceholderImageFlow = ai.defineFlow(
  {
    name: 'generatePlaceholderImageFlow',
    inputSchema: GeneratePlaceholderImageInputSchema,
    outputSchema: GeneratePlaceholderImageOutputSchema,
  },
  async input => {
    const {media} = await ai.generate({
      model: 'googleai/imagen-4.0-fast-generate-001',
      prompt: `Generate a placeholder image for a property with the following description: ${input.description}`,
    });
    return {imageDataUri: media.url!};
  }
);
