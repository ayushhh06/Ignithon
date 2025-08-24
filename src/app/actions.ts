'use server';

import { learningPathRecommendation } from '@/ai/flows/learning-path-recommendation';
import type { LearningPathRecommendationInput } from '@/ai/flows/learning-path-recommendation';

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
