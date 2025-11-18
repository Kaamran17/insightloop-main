"use client";
import { useMemo } from 'react';
import type { Feedback } from '@/hooks/use-feedback';
import { KpiCard } from './kpi-card';
import { Star, MessageSquare, TrendingUp, TrendingDown } from 'lucide-react';

const calculateMetrics = (feedbacks: Feedback[]) => {
  if (feedbacks.length === 0) {
    return {
      averageRating: 0,
      totalFeedbacks: 0,
      positiveFeedbackRate: 0,
      negativeFeedbackRate: 0,
    };
  }

  const total = feedbacks.length;
  const totalRating = feedbacks.reduce((acc, f) => acc + f.starRating, 0);
  const averageRating = totalRating / total;

  const positiveCount = feedbacks.filter(f => f.starRating >= 4).length;
  const positiveFeedbackRate = (positiveCount / total) * 100;

  const negativeCount = feedbacks.filter(f => f.starRating <= 2).length;
  const negativeFeedbackRate = (negativeCount / total) * 100;
  
  return {
    averageRating: averageRating,
    totalFeedbacks: total,
    positiveFeedbackRate: positiveFeedbackRate,
    negativeFeedbackRate: negativeFeedbackRate,
  };
};

export function KpiSummary({ feedbacks }: { feedbacks: Feedback[] }) {
  const { 
    averageRating, 
    totalFeedbacks, 
    positiveFeedbackRate,
    negativeFeedbackRate,
  } = useMemo(() => calculateMetrics(feedbacks), [feedbacks]);

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
      <KpiCard 
        title="Average Rating"
        value={averageRating.toFixed(2)}
        icon={Star}
        description="Overall average star rating."
      />
      <KpiCard 
        title="Total Feedbacks"
        value={totalFeedbacks.toString()}
        icon={MessageSquare}
        description="Total number of feedback submissions."
      />
      <KpiCard 
        title="Positive Feedback"
        value={`${positiveFeedbackRate.toFixed(0)}%`}
        icon={TrendingUp}
        description="Percentage of feedback with a 4 or 5-star rating."
      />
      <KpiCard 
        title="Negative Feedback"
        value={`${negativeFeedbackRate.toFixed(0)}%`}
        icon={TrendingDown}
        description="Percentage of feedback with 1 or 2-star rating."
      />
    </div>
  );
}
