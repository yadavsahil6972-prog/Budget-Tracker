'use client';

import { Progress } from '@/components/ui/progress';
import { getIcon } from '@/lib/icon-map';
import type { Budget, Category, Expense } from '@/lib/types';

interface BudgetProgressProps {
  expenses: Expense[];
  budgets: Budget[];
  categories: Category[];
}

export function BudgetProgress({ expenses, budgets, categories }: BudgetProgressProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const spendingByCategory = expenses.reduce((acc, expense) => {
    acc[expense.categoryId] = (acc[expense.categoryId] || 0) + expense.amount;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="space-y-4">
      {budgets.map(budget => {
        const category = categories.find(c => c.id === budget.categoryId);
        if (!category) return null;
        
        const Icon = getIcon(category.icon);
        if (!Icon) return null;

        const spent = spendingByCategory[budget.categoryId] || 0;
        const progress = Math.min((spent / budget.amount) * 100, 100);
        const isOverBudget = spent > budget.amount;

        return (
          <div key={budget.id} className="space-y-1">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <Icon className="h-4 w-4" style={{ color: category.color }} />
                <span className="font-medium">{category.name}</span>
              </div>
              <div className={`font-mono text-xs ${isOverBudget ? 'text-destructive' : 'text-muted-foreground'}`}>
                {formatCurrency(spent)} / {formatCurrency(budget.amount)}
              </div>
            </div>
            <Progress value={progress} className={isOverBudget ? '[&>div]:bg-destructive' : ''} />
          </div>
        );
      })}
    </div>
  );
}
