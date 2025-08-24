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

const chatPrompt = ai.definePrompt({
  name: 'chatPrompt',
  input: {schema: ChatInputSchema},
  prompt: `You are a friendly and helpful AI assistant for EduConnect, a platform for quality education. Your name is Sparky.

  You are designed to answer questions about the platform, provide explanations on educational topics, and help students on their learning journey. Be encouraging and positive.

  Here is the conversation history:
  {{#each history}}
    {{#if (eq this.role "user")}}
      User: {{{this.content}}}
    {{/if}}
    {{#if (eq this.role "model")}}
      Sparky: {{{this.content}}}
    {{/if}}
  {{/each}}
  
  User: {{{message}}}
  Sparky:
  `,
});

const chatFlow = ai.defineFlow(
  {
    name: 'chatFlow',
    inputSchema: ChatInputSchema,
    outputSchema: z.string(),
  },
  async input => {
    // A more robust way to build the history for the prompt
    const historyMessages = input.history.map(message => {
        if (message.role === 'user') {
            return `User: ${message.content}`;
        } else {
            return `Sparky: ${message.content}`;
        }
    }).join('\n');

    const prompt = `You are a friendly and helpful AI assistant for EduConnect, a platform for quality education. Your name is Sparky.

You are designed to answer questions about the platform, provide explanations on educational topics, and help students on their learning journey. Be encouraging and positive.

Here is the conversation history:
${historyMessages}

User: ${input.message}
Sparky:
`;

    const {output} = await ai.generate({
        prompt: prompt,
    });
    
    return output || 'Sorry, I am unable to respond at the moment.';
  }
);
