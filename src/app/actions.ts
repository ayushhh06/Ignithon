'use server';

import { learningPathRecommendation } from '@/ai/flows/learning-path-recommendation';
import type { LearningPathRecommendationInput } from '@/ai/flows/learning-path-recommendation';
import { chat } from '@/ai/flows/chatbot-flow';
import type { ChatHistory } from '@/lib/types';
import type { Message } from 'genkit/history';

export async function getLearningPathRecommendations(
  input: LearningPathRecommendationInput
) {
  try {
    const result = await learningPathRecommendation(input);
    return { success: true, data: result };
  } catch (error) {
    console.error('Error getting learning path recommendations:', error);
    return { success: false, error: 'Failed to get recommendations.' };
  }
}

export async function getChatbotResponse(history: Message[]) {
  try {
    const response = await chat(history);
    return { success: true, data: response };
  } catch (error) {
    console.error('Error getting chatbot response:', error);
    return { success: false, error: 'Failed to get response.' };
  }
}
