import type { Category, Budget, Expense } from './types';

export const categories: Category[] = [
  { id: 'cat-1', name: 'Food', icon: 'Utensils', color: 'hsl(15 70% 62%)' },
  { id: 'cat-2', name: 'Transport', icon: 'Car', color: 'hsl(210 40% 60%)' },
  { id: 'cat-3', name: 'Entertainment', icon: 'Ticket', color: 'hsl(260 50% 65%)' },
  { id: 'cat-4', name: 'Housing', icon: 'Home', color: 'hsl(45 65% 55%)' },
  { id: 'cat-5', name: 'Utilities', icon: 'Lightbulb', color: 'hsl(180 50% 50%)' },
  { id: 'cat-6', name: 'Health', icon: 'HeartPulse', color: 'hsl(0 70% 65%)' },
];

export const budgets: Budget[] = [
  { id: 'bud-1', categoryId: 'cat-1', amount: 500 },
  { id: 'bud-2', categoryId: 'cat-2', amount: 200 },
  { id: 'bud-3', categoryId: 'cat-3', amount: 150 },
  { id: 'bud-4', categoryId: 'cat-4', amount: 1200 },
  { id: 'bud-5', categoryId: 'cat-5', amount: 250 },
  { id: 'bud-6', categoryId: 'cat-6', amount: 100 },
];

const today = new Date();
const currentMonth = today.getMonth();
const currentYear = today.getFullYear();

const getDateInCurrentMonth = (day: number) => {
  const date = new Date(currentYear, currentMonth, day);
  return date.toISOString().split('T')[0];
};

export const expenses: Expense[] = [
  { id: 'exp-1', categoryId: 'cat-1', description: 'Groceries', amount: 75.50, date: getDateInCurrentMonth(2) },
  { id: 'exp-2', categoryId: 'cat-2', description: 'Gasoline', amount: 40.00, date: getDateInCurrentMonth(3) },
  { id: 'exp-3', categoryId: 'cat-3', description: 'Movie tickets', amount: 30.00, date: getDateInCurrentMonth(5) },
  { id: 'exp-4', categoryId: 'cat-1', description: 'Dinner out', amount: 55.20, date: getDateInCurrentMonth(6) },
  { id: 'exp-5', categoryId: 'cat-4', description: 'Rent', amount: 1200.00, date: getDateInCurrentMonth(1) },
  { id: 'exp-6', categoryId: 'cat-5', description: 'Electricity bill', amount: 85.00, date: getDateInCurrentMonth(7) },
  { id: 'exp-7', categoryId: 'cat-2', description: 'Bus fare', amount: 5.50, date: getDateInCurrentMonth(8) },
  { id: 'exp-8', categoryId: 'cat-6', description: 'Pharmacy', amount: 25.00, date: getDateInCurrentMonth(9) },
  { id: 'exp-9', categoryId: 'cat-1', description: 'Coffee shop', amount: 12.75, date: getDateInCurrentMonth(10) },
  { id: 'exp-10', categoryId: 'cat-3', description: 'Concert', amount: 80.00, date: getDateInCurrentMonth(11) },
];
