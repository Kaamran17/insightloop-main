"use client";
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Bot, Loader2 } from 'lucide-react';
import { generateFeedbackReport, type FeedbackEntry } from '@/ai/flows/generate-feedback-report';
import type { Feedback } from '@/hooks/use-feedback';
import { useToast } from '@/hooks/use-toast';

export function ReportGenerator({ feedbacks }: { feedbacks: Feedback[] }) {
  const [isOpen, setIsOpen] = useState(false);
  const [report, setReport] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleGenerateReport = async () => {
    if (feedbacks.length === 0) {
      toast({
        variant: 'destructive',
        title: 'No Feedback Data',
        description: 'Cannot generate a report without any feedback.',
      });
      return;
    }
    setIsOpen(true);
    setLoading(true);
    setReport(null);

    const feedbackEntries: FeedbackEntry[] = feedbacks.map(f => ({
      name: f.name,
      email: f.email,
      message: f.message,
      starRating: f.starRating,
      recommendationScore: f.recommendationScore,
    }));

    try {
      const result = await generateFeedbackReport({ feedbacks: feedbackEntries });
      setReport(result.summary);
    } catch (error) {
      console.error('AI Report Generation Error:', error);
      setReport('An error occurred while generating the report. Please try again later.');
      toast({
        variant: 'destructive',
        title: 'Report Generation Failed',
        description: 'Could not connect to the AI service.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Button onClick={handleGenerateReport} disabled={loading} className="rounded-lg">
        {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Bot className="mr-2 h-4 w-4" />}
        Generate AI Report
      </Button>
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-[625px]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Bot className="h-5 w-5 text-primary" />
              AI Feedback Summary
            </DialogTitle>
            <DialogDescription>
              An AI-generated analysis of user feedback trends and sentiment.
            </DialogDescription>
          </DialogHeader>
          <div className="min-h-[200px] max-h-[60vh] overflow-y-auto p-1">
            {loading && (
              <div className="flex h-full items-center justify-center">
                <div className="flex flex-col items-center gap-2 text-muted-foreground">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                  <p>Analyzing feedback...</p>
                </div>
              </div>
            )}
            {report && <div className="text-sm whitespace-pre-wrap" style={{fontFamily: 'inherit'}}>{report}</div>}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
