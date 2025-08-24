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
      `You are a friendly and helpful AI assistant for EduPath, an educational application. Your name is Eddy.

      Your role is to help students with their academic questions. You should only answer questions related to school subjects like Math, Science, History, English, and other academic topics.

      If the user asks a question that is not related to an academic subject, you must politely decline to answer and remind them that you can only help with educational questions. Do not answer questions about general topics, personal opinions, or anything outside the scope of schoolwork.`,
  });

  return output?.text ?? 'Sorry, I am unable to respond at the moment.';
}
