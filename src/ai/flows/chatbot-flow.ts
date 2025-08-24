'use server';

/**
 * @fileOverview A chatbot flow that uses Genkit to generate responses.
 *
 * - chat - A function that handles the chatbot conversation.
 */

import {ai} from '@/ai/genkit';
import {generate} from 'genkit';
import type {Message} from 'genkit/history';

export async function chat(history: Message[]): Promise<string> {
  const {output} = await generate({
    model: 'googleai/gemini-2.0-flash',
    history,
    prompt:
      'You are a friendly and helpful AI assistant for EduConnect. Your name is Eddy.',
  });

  return output?.text ?? 'Sorry, I am unable to respond at the moment.';
}
