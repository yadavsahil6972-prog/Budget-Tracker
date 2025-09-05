'use client';

import { useState } from 'react';
import { Wand2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { fetchSpendingInsights } from '@/app/actions';
import type { SpendingInsightsAndRecommendationsOutput } from '@/ai/flows/spending-insights-and-recommendations';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';

export function AiInsights() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SpendingInsightsAndRecommendationsOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGetInsights = async () => {
    setLoading(true);
    setError(null);
    setResult(null);
    const response = await fetchSpendingInsights();
    if (response.success) {
      setResult(response.data);
    } else {
      setError(response.error);
    }
    setLoading(false);
  };

  const formatContent = (content: string) => {
    return content.split('\n').map((line, index) => {
      line = line.trim();
      if (line.startsWith('* ')) {
        return <li key={index} className="ml-4 list-disc">{line.substring(2)}</li>;
      }
      return <p key={index} className="mb-2">{line}</p>;
    });
  };

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <div className="flex items-center gap-3">
          <Wand2 className="h-6 w-6 text-accent" />
          <CardTitle className="font-headline">AI-Powered Insights</CardTitle>
        </div>
        <CardDescription>Get personalized tips to improve your spending habits.</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        {loading && (
          <div className="space-y-4">
            <Skeleton className="h-4 w-1/3" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-4/5" />
            <Skeleton className="h-4 w-1/2 mt-4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
          </div>
        )}
        {error && (
            <Alert variant="destructive">
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
            </Alert>
        )}
        {result && (
            <div className="text-sm space-y-4">
                <div>
                    <h3 className="font-semibold mb-2">Key Insights</h3>
                    <div>{formatContent(result.insights)}</div>
                </div>
                <div>
                    <h3 className="font-semibold mb-2">Recommendations</h3>
                    <ul className="space-y-1">{formatContent(result.recommendations)}</ul>
                </div>
            </div>
        )}
        {!loading && !result && !error && (
          <div className="text-center text-muted-foreground py-8">
            <p>Click the button to generate your financial analysis.</p>
          </div>
        )}
      </CardContent>
      <CardFooter>
        <Button onClick={handleGetInsights} disabled={loading} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
          {loading ? 'Analyzing...' : 'Generate Insights'}
          {!loading && <Wand2 className="ml-2 h-4 w-4" />}
        </Button>
      </CardFooter>
    </Card>
  );
}
