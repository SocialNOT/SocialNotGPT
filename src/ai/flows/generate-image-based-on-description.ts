'use server';
/**
 * @fileOverview An image generation AI agent.
 *
 * - generateImageBasedOnDescription - A function that handles the image generation process.
 * - GenerateImageBasedOnDescriptionInput - The input type for the generateImageBasedOnDescription function.
 * - GenerateImageBasedOnDescriptionOutput - The return type for the generateImageBasedOnDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateImageBasedOnDescriptionInputSchema = z.object({
  description: z.string().describe('The description of the image to generate.'),
});
export type GenerateImageBasedOnDescriptionInput = z.infer<typeof GenerateImageBasedOnDescriptionInputSchema>;

const GenerateImageBasedOnDescriptionOutputSchema = z.object({
  imageUrl: z.string().describe('The generated image as a data URI.'),
});
export type GenerateImageBasedOnDescriptionOutput = z.infer<typeof GenerateImageBasedOnDescriptionOutputSchema>;

export async function generateImageBasedOnDescription(input: GenerateImageBasedOnDescriptionInput): Promise<GenerateImageBasedOnDescriptionOutput> {
  return generateImageBasedOnDescriptionFlow(input);
}

const generateImageBasedOnDescriptionPrompt = ai.definePrompt({
  name: 'generateImageBasedOnDescriptionPrompt',
  input: {schema: GenerateImageBasedOnDescriptionInputSchema},
  output: {schema: GenerateImageBasedOnDescriptionOutputSchema},
  prompt: `Generate an image based on the following description: {{{description}}}`,
});

const generateImageBasedOnDescriptionFlow = ai.defineFlow(
  {
    name: 'generateImageBasedOnDescriptionFlow',
    inputSchema: GenerateImageBasedOnDescriptionInputSchema,
    outputSchema: GenerateImageBasedOnDescriptionOutputSchema,
  },
  async input => {
    const {media} = await ai.generate({
      prompt: input.description,
      model: 'googleai/imagen-4.0-fast-generate-001',
    });
    if (!media?.url) {
      throw new Error('No image URL returned from the model.');
    }
    return {imageUrl: media.url!};
  }
);
