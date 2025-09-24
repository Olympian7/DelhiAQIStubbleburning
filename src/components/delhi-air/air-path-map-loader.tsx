'use client';

import dynamic from 'next/dynamic';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export const AirPathMapLoader = dynamic(() => import('@/components/delhi-air/air-path-map').then(mod => mod.AirPathMap), {
  ssr: false,
  loading: () => (
     <Card className="h-full">
        <CardHeader>
          <CardTitle>Pollution Air Path</CardTitle>
          <CardDescription>
            Visualizing wind patterns carrying pollutants to Delhi.
          </CardDescription>
        </CardHeader>
        <CardContent>
           <Skeleton className="relative aspect-[4/3] w-full rounded-lg" />
        </CardContent>
       </Card>
  )
});
