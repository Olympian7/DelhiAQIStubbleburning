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
            width="100%"
            height="100%"
            src="https://embed.windy.com/embed2.html?lat=28.61&lon=77.21&zoom=7&level=surface&overlay=pm2p5&product=ecmwf&menu_pana=false&features=true&timestamp=now&metric_wind=default&metric_temp=default&metric_press=default"
            frameBorder="0"
            className="absolute inset-0"
          ></iframe>
        </div>
      </CardContent>
    </Card>
  );
};
