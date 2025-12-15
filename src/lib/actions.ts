"use server";

import {
  generateImageBasedOnDescription,
  GenerateImageBasedOnDescriptionInput,
} from "@/ai/flows/generate-image-based-on-description";
import {
  generateImagePrompt,
  GenerateImagePromptInput,
} from "@/ai/flows/generate-image-prompt-from-topic";
import {
  suggestImageStyle as suggestImageStyleFlow,
  SuggestImageStyleInput,
} from "@/ai/flows/suggest-image-style";
import {
  generateAudioFromText,
  GenerateAudioFromTextInput,
} from "@/ai/flows/generate-audio-from-text";

/**
 * Generates an image based on a description.
 * This is a server action that calls the underlying Genkit flow.
 */
export async function generateImage(
  input: GenerateImageBasedOnDescriptionInput
) {
  return await generateImageBasedOnDescription(input);
}

/**
 * Generates a detailed image prompt from a topic.
 * This is a server action that calls the underlying Genkit flow.
 * Note: We're using this for the chat response as a stand-in for a generic text-gen model.
 */
export async function generateChatResponse(input: GenerateImagePromptInput) {
  return await generateImagePrompt(input);
}

/**
 * Generates an image prompt from a topic.
 * This is a server action that calls the underlying Genkit flow.
 */
export async function generateImagePromptFromTopic(input: GenerateImagePromptInput) {
    return await generateImagePrompt(input);
}


/**
 * Suggests an image style based on a prompt.
 * This is a server action that calls the underlying Genkit flow.
 */
export async function suggestImageStyle(input: SuggestImageStyleInput) {
  return await suggestImageStyleFlow(input);
}

/**
 * Generates audio from text.
 * This is a server action that calls the underlying Genkit flow.
 */
export async function generateAudio(input: GenerateAudioFromTextInput) {
  return await generateAudioFromText(input);
}
