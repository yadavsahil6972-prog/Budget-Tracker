'use server';
/**
 * @fileOverview Provides AI-powered insights and personalized recommendations based on spending habits and budget progress.
 *
 * - getSpendingInsightsAndRecommendations - A function that retrieves spending insights and recommendations.
 * - SpendingInsightsAndRecommendationsInput - The input type for the getSpendingInsightsAndRecommendations function.
 * - SpendingInsightsAndRecommendationsOutput - The return type for the getSpendingInsightsAndRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SpendingInsightsAndRecommendationsInputSchema = z.object({
  spendingData: z.string().describe('JSON string of the user\'s spending data, including categories and amounts.'),
  budgetGoals: z.string().describe('JSON string of the user\'s budget goals for each category.'),
  financialGoals: z.string().describe('JSON string of the user\'s overall financial goals.'),
});
export type SpendingInsightsAndRecommendationsInput = z.infer<typeof SpendingInsightsAndRecommendationsInputSchema>;

const SpendingInsightsAndRecommendationsOutputSchema = z.object({
  insights: z.string().describe('AI-generated insights based on the user\'s spending habits and budget progress.'),
  recommendations: z.string().describe('Personalized recommendations to optimize budget allocation and achieve financial goals.'),
});
export type SpendingInsightsAndRecommendationsOutput = z.infer<typeof SpendingInsightsAndRecommendationsOutputSchema>;

export async function getSpendingInsightsAndRecommendations(
  input: SpendingInsightsAndRecommendationsInput
): Promise<SpendingInsightsAndRecommendationsOutput> {
  return spendingInsightsAndRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'spendingInsightsAndRecommendationsPrompt',
  input: {schema: SpendingInsightsAndRecommendationsInputSchema},
  output: {schema: SpendingInsightsAndRecommendationsOutputSchema},
  prompt: `You are a personal finance advisor providing insights and recommendations based on user spending data, budget goals, and financial goals.

  Spending Data: {{{spendingData}}}
  Budget Goals: {{{budgetGoals}}}
  Financial Goals: {{{financialGoals}}}

  Analyze the spending data in relation to the budget goals and financial goals, and provide the following:

  1.  Key Insights: Identify spending patterns, areas where the user is over or under budget, and potential areas of concern.
  2.  Personalized Recommendations: Offer specific, actionable recommendations to help the user optimize their budget allocation, reduce unnecessary spending, and achieve their financial goals.
  3. Suggestions should include specific actions and justifications.

  Format the output as a JSON object with "insights" and "recommendations" fields.  Make the content engaging and easy to read.  Do not include any intro text.  Focus solely on insights and recommendations.
  `,
});

const spendingInsightsAndRecommendationsFlow = ai.defineFlow(
  {
    name: 'spendingInsightsAndRecommendationsFlow',
    inputSchema: SpendingInsightsAndRecommendationsInputSchema,
    outputSchema: SpendingInsightsAndRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
