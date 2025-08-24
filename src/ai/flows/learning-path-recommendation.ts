// This is a server-side file.
'use server';

/**
 * @fileOverview AI-powered learning path recommendations based on student grades.
 *
 * - learningPathRecommendation - A function that provides learning path recommendations.
 * - LearningPathRecommendationInput - The input type for the learningPathRecommendation function.
 * - LearningPathRecommendationOutput - The return type for the learningPathRecommendation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const LearningPathRecommendationInputSchema = z.object({
  studentName: z.string().describe('The name of the student.'),
  gradeLevel: z.number().describe('The grade level of the student (e.g., 1 for Grade 1).'),
  recentGrades: z.record(z.number()).describe('A record of recent grades for different subjects, where the key is the subject name and the value is the grade (0-100).'),
});
export type LearningPathRecommendationInput = z.infer<typeof LearningPathRecommendationInputSchema>;

const LearningPathRecommendationOutputSchema = z.object({
  recommendations: z.array(z.string()).describe('An array of recommended topics or subjects for the student to focus on.'),
  reasoning: z.string().describe('Explanation of why these topics are recommended'),
});
export type LearningPathRecommendationOutput = z.infer<typeof LearningPathRecommendationOutputSchema>;

export async function learningPathRecommendation(input: LearningPathRecommendationInput): Promise<LearningPathRecommendationOutput> {
  return learningPathRecommendationFlow(input);
}

const learningPathPrompt = ai.definePrompt({
  name: 'learningPathPrompt',
  input: {schema: LearningPathRecommendationInputSchema},
  output: {schema: LearningPathRecommendationOutputSchema},
  prompt: `You are an AI learning assistant that recommends areas of study to students.

  Based on the student's grade level, recent grades, and name, you will return a list of topics or subjects that the student should focus on to improve their academic performance.

  Student Name: {{{studentName}}}
  Grade Level: {{{gradeLevel}}}
  Recent Grades: {{{recentGrades}}}

  Given the above information, what topics should the student focus on and why? Return the topics as an array of strings in the "recommendations" field.  In the "reasoning" field explain the reason for your recommendation.
  `,
});

const learningPathRecommendationFlow = ai.defineFlow(
  {
    name: 'learningPathRecommendationFlow',
    inputSchema: LearningPathRecommendationInputSchema,
    outputSchema: LearningPathRecommendationOutputSchema,
  },
  async input => {
    const {output} = await learningPathPrompt(input);
    return output!;
  }
);
