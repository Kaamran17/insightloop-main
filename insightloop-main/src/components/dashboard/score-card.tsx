"use client";

import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

interface ScoreCardProps {
  title: string;
  score?: number;
  description: string;
  legend: { name: string; color: string }[];
  chartData: { name: string; value: number }[];
  chartColors: string[];
  isDonut?: boolean;
}

export function ScoreCard({
  title,
  score,
  description,
  legend,
  chartData,
  chartColors,
  isDonut = false
}: ScoreCardProps) {
  const totalValue = chartData.reduce((acc, entry) => acc + entry.value, 0);
  
  return (
    <Card className="rounded-2xl shadow-lg flex flex-col">
      <CardHeader>
        <CardTitle className="text-base font-semibold">{title}</CardTitle>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col items-center justify-center text-center">
        <div className="relative h-48 w-48">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={isDonut ? 50 : 60}
                outerRadius={isDonut ? 70 : 70}
                startAngle={isDonut ? 90 : 180}
                endAngle={isDonut ? 450 : 0}
                dataKey="value"
                stroke="none"
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={chartColors[index % chartColors.length]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          {!isDonut && (
             <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-bold">{score?.toFixed(0)}%</span>
                <span className="text-sm text-muted-foreground">{title.split('(')[0]}</span>
            </div>
          )}
        </div>
        <div className="mt-4 flex justify-center gap-4 text-xs">
          {legend.map((item) => (
            <div key={item.name} className="flex items-center gap-1">
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: item.color }} />
              <span>{item.name}</span>
            </div>
          ))}
        </div>
        <CardDescription className="mt-2 text-xs">{description}</CardDescription>
      </CardContent>
    </Card>
  );
}
