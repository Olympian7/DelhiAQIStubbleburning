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
import { ShieldCheck } from 'lucide-react';
import { getSafetyTips } from '@/app/actions';

export const SafetyTips: FC = () => {
  const [isPending, startTransition] = useTransition();
  const [tips, setTips] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateTips = () => {
    startTransition(async () => {
      setError(null);
      const result = await getSafetyTips();
       if (result.startsWith('Failed')) {
        setError(result);
        setTips(null);
      } else {
        setTips(result);
      }
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>AI Safety Tips</CardTitle>
        <CardDescription>
          Personalized advice based on current AQI levels.
        </CardDescription>
      </CardHeader>
      <CardContent className="min-h-[120px]">
        {isPending ? (
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
          </div>
        ) : error ? (
           <p className="text-sm text-destructive">{error}</p>
        ) : tips ? (
          <ul className="space-y-2 text-sm text-foreground/90 list-disc pl-4">
            {tips.split('\n').filter(tip => tip.trim().length > 0).map((tip, index) => (
              <li key={index}>{tip.replace(/^- /, '')}</li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-muted-foreground">
            Click the button to get AI-generated safety recommendations.
          </p>
        )}
      </CardContent>
      <CardFooter>
        <Button onClick={handleGenerateTips} disabled={isPending}>
          <ShieldCheck className="mr-2 h-4 w-4" />
          {isPending ? 'Generating...' : 'Generate Tips'}
        </Button>
      </CardFooter>
    </Card>
  );
};
