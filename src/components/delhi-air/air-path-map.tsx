import type { FC } from 'react';
import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export const AirPathMap: FC = () => {
  const mapImage = PlaceHolderImages.find((img) => img.id === 'map-north-india');

  return (
    <>
      <style>
        {`
          @keyframes draw {
            to {
              stroke-dashoffset: 0;
            }
          }
          .animate-path {
            stroke-dasharray: 1500;
            stroke-dashoffset: 1500;
            animation: draw 8s ease-in-out forwards infinite;
          }
        `}
      </style>
      <Card className="h-full">
        <CardHeader>
          <CardTitle>Pollution Air Path</CardTitle>
          <CardDescription>
            Visualizing wind patterns carrying pollutants to Delhi.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg">
            {mapImage && (
              <Image
                src={mapImage.imageUrl}
                alt={mapImage.description}
                fill
                className="object-cover"
                data-ai-hint={mapImage.imageHint}
              />
            )}
            <svg
              className="absolute inset-0 h-full w-full"
              viewBox="0 0 1200 800"
              preserveAspectRatio="xMidYMid meet"
            >
              {/* Path from Punjab/Haryana to Delhi */}
              <path
                d="M300,150 Q550,300 700,550"
                stroke="url(#path-gradient)"
                strokeWidth="10"
                strokeLinecap="round"
                fill="none"
                className="animate-path"
              />

              <defs>
                <linearGradient id="path-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" style={{ stopColor: 'hsl(var(--primary))', stopOpacity: 0.8 }} />
                  <stop offset="100%" style={{ stopColor: 'hsl(var(--destructive))', stopOpacity: 0.9 }} />
                </linearGradient>
              </defs>

              {/* Source Locations */}
              <g>
                <circle cx="300" cy="150" r="20" fill="hsl(var(--primary))" fillOpacity="0.7" />
                <circle cx="300" cy="150" r="30" stroke="hsl(var(--primary))" strokeWidth="3" fill="none" fillOpacity="0.5">
                    <animate attributeName="r" from="25" to="40" dur="2s" repeatCount="indefinite" />
                    <animate attributeName="opacity" from="1" to="0" dur="2s" repeatCount="indefinite" />
                </circle>
                <text x="250" y="130" fill="hsl(var(--foreground))" fontSize="24" fontWeight="bold">Punjab</text>
              </g>
              <g>
                <circle cx="450" cy="280" r="15" fill="hsl(var(--primary))" fillOpacity="0.7" />
                 <circle cx="450" cy="280" r="25" stroke="hsl(var(--primary))" strokeWidth="3" fill="none" fillOpacity="0.5">
                    <animate attributeName="r" from="20" to="35" dur="2.5s" repeatCount="indefinite" />
                    <animate attributeName="opacity" from="1" to="0" dur="2.5s" repeatCount="indefinite" />
                </circle>
                <text x="390" y="320" fill="hsl(var(--foreground))" fontSize="24" fontWeight="bold">Haryana</text>
              </g>

              {/* Destination: Delhi */}
              <g>
                <circle cx="700" cy="550" r="25" fill="hsl(var(--destructive))" />
                <circle cx="700" cy="550" r="35" stroke="hsl(var(--destructive))" strokeWidth="4" fill="none">
                   <animate attributeName="r" from="30" to="50" dur="1.5s" repeatCount="indefinite" />
                   <animate attributeName="opacity" from="1" to="0" dur="1.5s" repeatCount="indefinite" />
                </circle>
                <text x="740" y="560" fill="hsl(var(--foreground))" fontSize="32" fontWeight="bold">Delhi</text>
              </g>
            </svg>
          </div>
        </CardContent>
      </Card>
    </>
  );
};
