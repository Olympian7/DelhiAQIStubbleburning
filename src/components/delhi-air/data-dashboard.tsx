"use client";

import type { FC } from 'react';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { stubbleBurningData } from '@/lib/data';

const chartData = [
  {
    name: 'Stubble Burning Incidents',
    Punjab: stubbleBurningData.punjabIncidents,
    Haryana: stubbleBurningData.haryanaIncidents,
  },
];

export const DataDashboard: FC = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Data Dashboard</CardTitle>
        <CardDescription>
          High incident counts, particularly from Punjab, are a primary driver of severe pollution levels in Delhi during this season.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              margin={{
                top: 5,
                right: 30,
                left: 20,
                bottom: 5,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" />
              <YAxis stroke="hsl(var(--muted-foreground))" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(var(--card))',
                  borderColor: 'hsl(var(--border))',
                }}
              />
              <Legend wrapperStyle={{ color: 'hsl(var(--foreground))' }} />
              <Bar dataKey="Punjab" fill="hsl(var(--chart-1))" />
              <Bar dataKey="Haryana" fill="hsl(var(--chart-2))" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
};
