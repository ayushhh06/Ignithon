'use server';

/**
 * @fileOverview A chatbot flow that uses Genkit to generate responses.
 *
 * - chat - A function that handles the chatbot conversation.
 */

import {ai} from '@/ai/genkit';
import { generate } from 'genkit';
import type {Message} from 'genkit/history';
import type { ChatHistory } from '@/app/actions';

export async function chat(history: ChatHistory): Promise<string> {
  const model = 'googleai/gemini-2.0-flash';
  
  const {output} = await generate({
    model,
    history: history as Message[],
    prompt: 'You are a friendly and helpful AI assistant for EduConnect. Your name is Eddy.',
  });

  return output?.text ?? 'Sorry, I am unable to respond at the moment.';
}
