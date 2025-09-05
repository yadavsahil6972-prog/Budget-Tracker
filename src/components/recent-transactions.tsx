import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import type { Category, Expense } from '@/lib/types';
import { ScrollArea } from './ui/scroll-area';

interface RecentTransactionsProps {
  expenses: Expense[];
  categories: Category[];
}

export function RecentTransactions({ expenses, categories }: RecentTransactionsProps) {
  const sortedExpenses = [...expenses].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 10);
  const categoryMap = new Map(categories.map(c => [c.id, c]));

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };
  
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Recent Transactions</CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[300px]">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Description</TableHead>
              <TableHead className="hidden sm:table-cell">Category</TableHead>
              <TableHead className="hidden sm:table-cell">Date</TableHead>
              <TableHead className="text-right">Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sortedExpenses.map(expense => {
              const category = categoryMap.get(expense.categoryId);
              return (
                <TableRow key={expense.id}>
                  <TableCell>
                    <div className="font-medium">{expense.description}</div>
                     <div className="text-sm text-muted-foreground sm:hidden">
                      {category?.name} - {formatDate(expense.date)}
                    </div>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    {category && <Badge variant="outline">{category.name}</Badge>}
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">{formatDate(expense.date)}</TableCell>
                  <TableCell className="text-right font-mono">{formatCurrency(expense.amount)}</TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
