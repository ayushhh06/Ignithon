'use server';
/**
 * @fileOverview A simple AI chatbot flow.
 *
 * - chat - A function that handles the chatbot conversation.
 * - ChatInput - The input type for the chat function.
 * - ChatOutput - The return type for the chat function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ChatMessageSchema = z.object({
  role: z.enum(['user', 'model']),
  content: z.string(),
});

const ChatInputSchema = z.object({
  history: z.array(ChatMessageSchema).describe('The chat history.'),
  message: z.string().describe('The latest user message.'),
});
export type ChatInput = z.infer<typeof ChatInputSchema>;

export type ChatOutput = string;

export async function chat(input: ChatInput): Promise<ChatOutput> {
  return chatFlow(input);
}

const chatFlow = ai.defineFlow(
  {
    name: 'chatFlow',
    inputSchema: ChatInputSchema,
    outputSchema: z.string(),
  },
  async input => {
    const {output} = await ai.generate({
      prompt: `You are a friendly and helpful AI assistant for EduConnect, a platform for quality education. Your name is Sparky. You are designed to answer questions about the platform, provide explanations on educational topics, and help students on their learning journey. Be encouraging and positive.`,
      history: [
        ...input.history,
        { role: 'user', content: input.message },
      ],
    });
    
    return output || 'Sorry, I am unable to respond at the moment.';
  }
);
