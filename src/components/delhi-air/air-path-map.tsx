"use client";

import type { FC } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export const AirPathMap: FC = () => {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Pollution Air Path</CardTitle>
        <CardDescription>
          Visualizing wind patterns carrying pollutants to Delhi.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg">
          <iframe
            src="https://embed.windy.com/embed.html?type=map&location=coordinates&metricWind=default&metricTemp=default&metricRain=default&metricSnow=default&zoom=6&level=surface&overlay=pm25&product=ecmwf&menu=&message=true&calendar=now&pressure=&type=map&location=coordinates&metricWind=default&metricTemp=default&metricRain=default&metricSnow=default&lat=29.524&lon=77.019&detail=true&detailLat=28.614&detailLon=77.209"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 h-full w-full"
            title="Interactive Map of North India Wind Patterns"
          ></iframe>
        </div>
      </CardContent>
    </Card>
  );
};
