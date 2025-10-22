'use server';
/**
 * @fileOverview Generates a detailed image prompt from a given topic or keywords.
 *
 * - generateImagePrompt - A function that generates an image prompt from a topic.
 * - GenerateImagePromptInput - The input type for the generateImagePrompt function.
 * - GenerateImagePromptOutput - The return type for the generateImagePrompt function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateImagePromptInputSchema = z.object({
  topic: z.string().describe('The topic or keywords to generate an image prompt from.'),
});
export type GenerateImagePromptInput = z.infer<typeof GenerateImagePromptInputSchema>;

const GenerateImagePromptOutputSchema = z.object({
  prompt: z.string().describe('A detailed image prompt generated from the given topic.'),
});
export type GenerateImagePromptOutput = z.infer<typeof GenerateImagePromptOutputSchema>;

export async function generateImagePrompt(input: GenerateImagePromptInput): Promise<GenerateImagePromptOutput> {
  return generateImagePromptFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateImagePromptPrompt',
  input: {schema: GenerateImagePromptInputSchema},
  output: {schema: GenerateImagePromptOutputSchema},
  prompt: `You are an AI prompt engineer specializing in creating detailed and evocative image prompts for AI image generation models like DALL-E, Midjourney and Imagen.

  Given a topic or keywords, your task is to generate a comprehensive and creative image prompt that will guide the AI model to produce a high-quality and visually appealing image.

  Consider various aspects such as subject matter, artistic style, lighting, composition, color palettes, and any additional details that could enhance the image.

  Please provide a prompt that is specific, imaginative, and tailored to the capabilities of AI image generation.

  Topic/Keywords: {{{topic}}}
  `,
});

const generateImagePromptFlow = ai.defineFlow(
  {
    name: 'generateImagePromptFlow',
    inputSchema: GenerateImagePromptInputSchema,
    outputSchema: GenerateImagePromptOutputSchema,
  },
  async input => {
    const llmResponse = await ai.generate({
      model: 'googleai/gemini-1.5-flash',
      prompt: `You are an AI prompt engineer specializing in creating detailed and evocative image prompts for AI image generation models like DALL-E, Midjourney and Imagen.

  Given a topic or keywords, your task is to generate a comprehensive and creative image prompt that will guide the AI model to produce a high-quality and visually appealing image.

  Consider various aspects such as subject matter, artistic style, lighting, composition, color palettes, and any additional details that could enhance the image.

  Please provide a prompt that is specific, imaginative, and tailored to the capabilities of AI image generation.

  Topic/Keywords: ${input.topic}
  `,
      output: {
        schema: GenerateImagePromptOutputSchema,
      },
    });

    return llmResponse.output()!;
  }
);