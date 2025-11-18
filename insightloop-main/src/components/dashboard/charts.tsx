"use client";

import { useMemo } from 'react';
import type { Feedback } from '@/hooks/use-feedback';
import { ScoreCard } from './score-card';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { format } from 'date-fns';

const calculateMetrics = (feedbacks: Feedback[]) => {
  if (feedbacks.length === 0) {
    return {
      ces: { score: 0, easy: 0, hard: 0 },
      nps: { score: 0, promoters: 0, detractors: 0 },
    };
  }

  const total = feedbacks.length;

  // CES: 4-5 is Easy, 1-3 is Hard. Score is % Easy.
  const easyCount = feedbacks.filter(f => f.starRating >= 4).length;
  const cesScore = (easyCount / total) * 100;

  // NPS: 5 is Promoter, 1-3 is Detractor. Score is % Promoters - % Detractors.
  const npsPromoters = feedbacks.filter(f => f.recommendationScore === 5).length;
  const npsDetractors = feedbacks.filter(f => f.recommendationScore <= 3).length;
  const npsScore = ((npsPromoters - npsDetractors) / total) * 100;
  
  return {
    ces: { score: cesScore, easy: easyCount, hard: total - easyCount },
    nps: { score: npsScore, promoters: npsPromoters, detractors: npsDetractors },
  };
};

const RatingsTrendChart = ({ feedbacks }: { feedbacks: Feedback[] }) => {
  const chartData = useMemo(() => {
    if (feedbacks.length === 0) return [];
    
    // Sort feedbacks by date
    const sortedFeedbacks = [...feedbacks].sort((a, b) => a.createdAt.toDate().getTime() - b.createdAt.toDate().getTime());
    
    let cumulativeRating = 0;
    return sortedFeedbacks.map((f, index) => {
      cumulativeRating += f.starRating;
      return {
        date: f.createdAt.toDate(),
        'Average Rating Over Time': cumulativeRating / (index + 1),
      };
    });
  }, [feedbacks]);

  return (
    <Card className="rounded-2xl shadow-lg mt-6">
      <CardHeader>
        <CardTitle>Ratings Trend Over Time</CardTitle>
        <CardDescription>Average rating trend based on feedback submission time.</CardDescription>
      </CardHeader>
      <CardContent className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={chartData}
            margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id="colorRating" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(var(--accent))" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="hsl(var(--accent))" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis
              dataKey="date"
              tickFormatter={(date) => format(date, 'MM/dd, hh:mm a')}
              minTickGap={40}
              tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
            />
            <YAxis
              domain={[0, 5]}
              label={{ value: 'Rating (1-5)', angle: -90, position: 'insideLeft', fill: 'hsl(var(--muted-foreground))' }}
              tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(var(--card))',
                borderColor: 'hsl(var(--border))',
                borderRadius: 'var(--radius)',
              }}
              labelFormatter={(label) => format(new Date(label), 'PPP p')}
            />
            <Area type="monotone" dataKey="Average Rating Over Time" stroke="hsl(var(--accent))" fillOpacity={1} fill="url(#colorRating)" />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};


export function Charts({ feedbacks }: { feedbacks: Feedback[] }) {
  const { ces, nps } = useMemo(() => calculateMetrics(feedbacks), [feedbacks]);

  return (
    <>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <ScoreCard
          title="Customer Effort Score (CES)"
          score={ces.score}
          description="Indicates how easy it was for customers to complete their goal (scale 1-5)."
          legend={[
            { name: 'Easy Experience', color: 'hsl(var(--chart-2))' },
            { name: 'Hard Experience', color: 'hsl(var(--muted))' },
          ]}
          chartData={[{ name: 'Easy', value: ces.easy }, { name: 'Hard', value: ces.hard }]}
          chartColors={['hsl(var(--chart-2))', 'hsl(var(--muted))']}
        />
        <ScoreCard
          title="Net Promoter Score (NPS Proxy)"
          score={nps.score}
          description="Shows how likely customers are to recommend your service (scale 1-5)."
          legend={[
            { name: 'Promoters', color: 'hsl(var(--chart-1))' },
            { name: 'Passive/Detractors', color: 'hsl(var(--muted))' },
          ]}
          chartData={[{ name: 'Promoters', value: nps.promoters }, { name: 'Detractors', value: nps.detractors }]}
          chartColors={['hsl(var(--chart-1))', 'hsl(var(--muted))']}
        />
      </div>
      <RatingsTrendChart feedbacks={feedbacks} />
    </>
  );
}
