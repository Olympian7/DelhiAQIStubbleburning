"use client";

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
import { MapPin } from 'lucide-react';

export const AirPathMap: FC = () => {
  const mapImage = PlaceHolderImages.find(img => img.id === 'map-north-india');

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
            viewBox="0 0 400 300"
            preserveAspectRatio="xMidYMid meet"
          >
            {/* Pollution path */}
            <path
              d="M100 50 Q 150 150 250 200"
              stroke="url(#pollution-gradient)"
              strokeWidth="10"
              strokeLinecap="round"
              fill="none"
              strokeDasharray="20 10"
              className="animate-wind-path"
            />

            {/* Animated particles */}
            <circle cx="100" cy="50" r="3" fill="rgba(255, 255, 255, 0.8)">
              <animateMotion
                dur="6s"
                repeatCount="indefinite"
                path="M100 50 Q 150 150 250 200"
              />
            </circle>
            <circle cx="100" cy="50" r="2" fill="rgba(255, 255, 255, 0.6)">
              <animateMotion
                dur="8s"
                repeatCount="indefinite"
                begin="2s"
                path="M100 50 Q 150 150 250 200"
              />
            </circle>
             <circle cx="100" cy="50" r="3" fill="rgba(255, 255, 255, 0.7)">
              <animateMotion
                dur="7s"
                repeatCount="indefinite"
                begin="4s"
                path="M100 50 Q 150 150 250 200"
              />
            </circle>

            {/* Location Pins and Labels */}
            <g className="location-pin">
              <MapPin
                x="242"
                y="192"
                className="h-6 w-6 fill-red-500 text-white stroke-2"
              />
              <text
                x="250"
                y="222"
                fontSize="10"
                fontWeight="bold"
                fill="white"
                stroke="black"
                strokeWidth="0.5"
                textAnchor="middle"
              >
                Delhi
              </text>
            </g>
            <g className="location-pin">
              <MapPin
                x="92"
                y="42"
                className="h-5 w-5 fill-yellow-400 text-white"
              />
              <text
                x="100"
                y="38"
                fontSize="8"
                fontWeight="bold"
                fill="white"
                stroke="black"
                strokeWidth="0.5"
                textAnchor="middle"
              >
                Punjab/Haryana
              </text>
            </g>

            <defs>
              <linearGradient
                id="pollution-gradient"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop
                  offset="0%"
                  style={{ stopColor: 'rgba(255, 204, 0, 0.7)', stopOpacity: 1 }}
                />
                <stop
                  offset="100%"
                  style={{ stopColor: 'rgba(239, 68, 68, 0.8)', stopOpacity: 1 }}
                />
              </linearGradient>
            </defs>
          </svg>
        </div>
        <style jsx>{`
          @keyframes dash {
            to {
              stroke-dashoffset: -100;
            }
          }
          .animate-wind-path {
            stroke-dashoffset: 0;
            animation: dash 5s linear infinite;
          }
          .location-pin {
            filter: drop-shadow(0px 2px 2px rgba(0, 0, 0, 0.7));
          }
        `}</style>
      </CardContent>
    </Card>
  );
};