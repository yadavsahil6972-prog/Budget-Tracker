'use server';

import { getSpendingInsightsAndRecommendations } from '@/ai/flows/spending-insights-and-recommendations';
import { budgets, expenses, categories } from '@/lib/data';

export async function fetchSpendingInsights() {
  try {
    const spendingData = JSON.stringify(expenses.map(e => ({
      category: categories.find(c => c.id === e.categoryId)?.name,
      amount: e.amount,
      date: e.date,
      description: e.description,
    })));

    const budgetGoals = JSON.stringify(budgets.map(b => ({
      category: categories.find(c => c.id === b.categoryId)?.name,
      amount: b.amount,
    })));

    // Mocked financial goals for demonstration
    const financialGoals = JSON.stringify([
      "Save for a down payment on a house.",
      "Reduce discretionary spending (Entertainment, Food) by 10%.",
      "Build an emergency fund of $1,000.",
    ]);

    const result = await getSpendingInsightsAndRecommendations({
      spendingData,
      budgetGoals,
      financialGoals,
    });

    return { success: true, data: result };
  } catch (error) {
    console.error("Error fetching spending insights:", error);
    return { success: false, error: 'Failed to get insights. Please try again.' };
  }
}
