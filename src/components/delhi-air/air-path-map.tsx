"use client";

import type { FC } from 'react';
import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

type Pollutant = 'pm2p5' | 'pm10';

export const AirPathMap: FC = () => {
  const [pollutant, setPollutant] = useState<Pollutant>('pm2p5');

  const windyUrl = `https://embed.windy.com/embed2.html?lat=28.61&lon=77.21&zoom=7&level=surface&overlay=${pollutant}&product=ecmwf&menu_pana=false&features=true&timestamp=now&metric_wind=default&metric_temp=default&metric_press=default`;

  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle>Pollution Air Path</CardTitle>
            <CardDescription>
              Visualizing wind patterns carrying pollutants to Delhi.
            </CardDescription>
          </div>
          <Tabs
            defaultValue="pm2p5"
            onValueChange={(value) => setPollutant(value as Pollutant)}
          >
            <TabsList>
              <TabsTrigger value="pm2p5">PM2.5</TabsTrigger>
              <TabsTrigger value="pm10">PM10</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </CardHeader>
      <CardContent>
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg">
          <iframe
            key={pollutant}
            width="100%"
            height="100%"
            src={windyUrl}
            frameBorder="0"
            className="absolute inset-0"
          ></iframe>
        </div>
      </CardContent>
    </Card>
  );
};
