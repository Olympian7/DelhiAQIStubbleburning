'use client';

import type { FC } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from 'recharts';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

const data = [
  { name: 'Traffic', value: 40 },
  { name: 'Stubble Burning', value: 30 },
  { name: 'Industrial', value: 15 },
  { name: 'Dust', value: 10 },
  { name: 'Other', value: 5 },
];

const COLORS = [
  'hsl(var(--chart-1))',
  'hsl(24.6 95% 53.1%)',
  'hsl(47.9 95.8% 53.1%)',
  'hsl(0 84.2% 60.2%)',
  'hsl(285.7 72.3% 53.3%)',
];

export const PollutionSources: FC = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Pollution Sources</CardTitle>
        <CardDescription>Breakdown of pollutants for today.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                labelLine={false}
                innerRadius={60}
                outerRadius={80}
                fill="#8884d8"
                paddingAngle={5}
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Legend
                iconType="circle"
                layout="horizontal"
                verticalAlign="bottom"
                align="center"
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
};
