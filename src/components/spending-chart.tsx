'use client';

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip } from 'recharts';
import {
  ChartContainer,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart';
import type { Category, Expense } from '@/lib/types';
import { useMemo } from 'react';

interface SpendingChartProps {
  expenses: Expense[];
  categories: Category[];
}

const formatCurrency = (value: number | string) => {
  const amount = typeof value === 'string' ? Number(value) : value;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};


export function SpendingChart({ expenses, categories }: SpendingChartProps) {
  const { chartData, chartConfig } = useMemo(() => {
    const spendingByCategory: { [key: string]: number } = {};
    for (const expense of expenses) {
      if (!spendingByCategory[expense.categoryId]) {
        spendingByCategory[expense.categoryId] = 0;
      }
      spendingByCategory[expense.categoryId] += expense.amount;
    }

    const data = categories.map(category => ({
      name: category.name,
      amount: spendingByCategory[category.id] || 0,
      fill: `var(--color-${category.id})`,
    }));

    const config: ChartConfig = {};
    categories.forEach(category => {
      config[category.id] = {
        label: category.name,
        color: category.color,
      };
    });

    return { chartData: data, chartConfig: config };
  }, [expenses, categories]);

  return (
    <ChartContainer config={chartConfig} className="min-h-[250px] w-full">
      <BarChart accessibilityLayer data={chartData} margin={{ top: 20, right: 20, bottom: 5, left: 0 }}>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="name"
          tickLine={false}
          tickMargin={10}
          axisLine={false}
        />
         <YAxis
          tickFormatter={formatCurrency}
          tickLine={false}
          axisLine={false}
          width={80}
        />
        <Tooltip
          cursor={false}
          content={<ChartTooltipContent formatter={formatCurrency} />}
        />
        <Bar dataKey="amount" radius={4} />
      </BarChart>
    </ChartContainer>
  );
}
