"use client";

import type { FC } from 'react';
import { MapContainer, TileLayer, Polyline, CircleMarker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

// Define the pollution path
const pollutionPath: [number, number][] = [
  [30.7333, 76.7794], // Chandigarh
  [29.97, 76.85],     // Ambala (Haryana)
  [29.1492, 76.9915], // Sonipat (Haryana)
  [28.7041, 77.1025], // Delhi
];

const windyApiKey = process.env.NEXT_PUBLIC_WINDY_API_KEY;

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
           <MapContainer
            center={[29.5, 77.0]}
            zoom={7}
            style={{ height: '100%', width: '100%' }}
            className="rounded-lg"
          >
           {windyApiKey ? (
             <>
                <TileLayer
                  url={`https://tiles.windy.com/tiles/v11.05/dark-map/{z}/{x}/{y}.png?key=${windyApiKey}`}
                  attribution='&copy; <a href="https://www.windy.com">Windy</a>'
                />
                <TileLayer
                    url={`https://tiles.windy.com/tiles/v11.05/pm2p5/{z}/{x}/{y}.png?key=${windyApiKey}`}
                    attribution='&copy; <a href="https://www.windy.com">Windy</a>'
                    opacity={0.7}
                />
             </>
            ) : (
                <TileLayer
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                />
            )}
            <Polyline
              pathOptions={{ color: 'red', weight: 4, dashArray: '5, 10' }}
              positions={pollutionPath}
            />
            {pollutionPath.map((point, i) => (
              <CircleMarker
                key={i}
                center={point}
                radius={8}
                pathOptions={{
                  fillColor: 'orange',
                  color: 'red',
                  weight: 2,
                  opacity: 1,
                  fillOpacity: 0.7,
                }}
              >
                <Popup>
                  Pollution plume step {i + 1}
                </Popup>
              </CircleMarker>
            ))}
          </MapContainer>
        </div>
      </CardContent>
    </Card>
  );
};
