import { config } from 'dotenv';
config();

import '@/ai/flows/suggest-image-style.ts';
import '@/ai/flows/generate-image-based-on-description.ts';
import '@/ai/flows/generate-image-prompt-from-topic.ts';
import '@/ai/flows/generate-audio-from-text.ts';
