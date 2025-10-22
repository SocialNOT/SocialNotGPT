'use server';

/**
 * @fileOverview A flow to suggest image styles based on a given prompt.
 *
 * - suggestImageStyle - A function that suggests an image style based on the prompt.
 * - SuggestImageStyleInput - The input type for the suggestImageStyle function.
 * - SuggestImageStyleOutput - The return type for the suggestImageStyle function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestImageStyleInputSchema = z.object({
  imagePrompt: z
    .string()
    .describe('The prompt to generate the image for which a style is suggested.'),
});
export type SuggestImageStyleInput = z.infer<typeof SuggestImageStyleInputSchema>;

const SuggestImageStyleOutputSchema = z.object({
  suggestedStyle: z
    .string()
    .describe('The suggested style for the generated image based on the prompt.'),
});
export type SuggestImageStyleOutput = z.infer<typeof SuggestImageStyleOutputSchema>;

export async function suggestImageStyle(input: SuggestImageStyleInput): Promise<SuggestImageStyleOutput> {
  return suggestImageStyleFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestImageStylePrompt',
  input: {schema: SuggestImageStyleInputSchema},
  output: {schema: SuggestImageStyleOutputSchema},
  prompt: `You are an AI assistant specializing in suggesting visual styles for image generation.

  Based on the following image prompt, suggest a suitable visual style for the image.
  Consider various art movements, photographic styles, and digital art techniques.
  Provide a concise style suggestion that can be directly used as a parameter in image generation.

  Image Prompt: {{{imagePrompt}}}

  Style Suggestion:`,
});

const suggestImageStyleFlow = ai.defineFlow(
  {
    name: 'suggestImageStyleFlow',
    inputSchema: SuggestImageStyleInputSchema,
    outputSchema: SuggestImageStyleOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
