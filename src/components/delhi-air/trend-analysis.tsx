"use client";

import { useState, useTransition, type FC } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Wand2 } from 'lucide-react';
import { getTrendAnalysis } from '@/app/actions';

export const TrendAnalysis: FC = () => {
  const [isPending, startTransition] = useTransition();
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalysis = () => {
    startTransition(async () => {
      setError(null);
      const result = await getTrendAnalysis();
      if (result.startsWith('Failed')) {
        setError(result);
        setAnalysis(null);
      } else {
        setAnalysis(result);
      }
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Trend Analysis</CardTitle>
        <CardDescription>
          AI-powered insights on the impact of stubble burning.
        </CardDescription>
      </CardHeader>
      <CardContent className="min-h-[120px]">
        {isPending ? (
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
          </div>
        ) : error ? (
          <p className="text-sm text-destructive">{error}</p>
        ) : analysis ? (
          <p className="text-sm text-foreground/90 whitespace-pre-wrap">{analysis}</p>
        ) : (
          <p className="text-sm text-muted-foreground">
            Click the button to generate an analysis of current trends.
          </p>
        )}
      </CardContent>
      <CardFooter>
        <Button onClick={handleAnalysis} disabled={isPending}>
          <Wand2 className="mr-2 h-4 w-4" />
          {isPending ? 'Analyzing...' : 'Analyze Trends'}
        </Button>
      </CardFooter>
    </Card>
  );
};
