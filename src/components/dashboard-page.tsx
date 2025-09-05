import { WalletMinimal } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AddExpenseDialog } from '@/components/add-expense-dialog';
import { AiInsights } from '@/components/ai-insights';
import { BudgetProgress } from '@/components/budget-progress';
import { OverviewCards } from '@/components/overview-cards';
import { RecentTransactions } from '@/components/recent-transactions';
import { SpendingChart } from '@/components/spending-chart';
import { categories, expenses, budgets } from '@/lib/data';

export function DashboardPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6">
        <div className="flex items-center gap-3">
          <WalletMinimal className="h-7 w-7 text-primary" />
          <h1 className="font-headline text-2xl font-bold tracking-tight">
            BudgetWise
          </h1>
        </div>
        <div className="ml-auto">
          <AddExpenseDialog categories={categories} />
        </div>
      </header>
      <main className="flex flex-1 flex-col gap-4 p-4 sm:p-6 md:gap-8">
        <OverviewCards expenses={expenses} budgets={budgets} />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-5 md:gap-8">
          <div className="md:col-span-3">
            <Card>
              <CardHeader>
                <CardTitle className="font-headline">Spending by Category</CardTitle>
              </CardHeader>
              <CardContent>
                <SpendingChart expenses={expenses} categories={categories} />
              </CardContent>
            </Card>
          </div>
          <div className="md:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="font-headline">Budget Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <BudgetProgress expenses={expenses} budgets={budgets} categories={categories} />
              </CardContent>
            </Card>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-5 md:gap-8">
          <div className="md:col-span-3">
             <RecentTransactions expenses={expenses} categories={categories} />
          </div>
          <div className="md:col-span-2">
            <AiInsights />
          </div>
        </div>
      </main>
    </div>
  );
}
