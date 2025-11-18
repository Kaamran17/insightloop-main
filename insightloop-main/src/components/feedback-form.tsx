"use client";

import { useMemo, useRef, useState, useEffect } from "react";
import { useActionState } from "react";
import { useToast } from "@/hooks/use-toast";
import { submitFeedback } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { StarRating } from "@/components/star-rating";
import { Loader2 } from "lucide-react";

const initialState = {
  message: '',
  errors: undefined,
  success: false,
};

const ratingMessages: { [key: number]: string } = {
  1: "We’re sorry for your experience. We’ll work to improve.",
  2: "We appreciate your honesty — we’ll do better.",
  3: "Thanks! Your feedback helps us grow.",
  4: "Glad you liked it! We’ll keep improving.",
  5: "Awesome! We’re thrilled you loved it!",
};

const recommendationMessages: { [key: number]: string } = {
  1: "We're sorry to hear that. We'll strive to win your recommendation.",
  2: "We'll work hard to improve and earn a better score from you.",
  3: "Thank you. We're always looking for ways to be even better.",
  4: "That's great to hear! We appreciate your support.",
  5: "Thank you for the high praise! We're glad to have you as a promoter.",
};

export function FeedbackForm() {
  const [state, formAction, pending] = useActionState(submitFeedback, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  const [starRating, setStarRating] = useState(0);
  const [recommendationScore, setRecommendationScore] = useState(0);

  useEffect(() => {
    if (state.success) {
      toast({
        variant: "success",
        description: state.message,
      });
      formRef.current?.reset();
      setStarRating(0);
      setRecommendationScore(0);
    } else if (state.message && !state.errors) {
       toast({
          variant: "destructive",
          title: "Uh oh! Something went wrong.",
          description: state.message,
        });
    }
  }, [state, toast]);

  return (
    <form ref={formRef} action={formAction} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="name">Name</Label>
          <Input id="name" name="name" placeholder="Enter your name" className="bg-background/80 rounded-lg"/>
          {state.errors?.name && <p className="text-sm text-destructive mt-1">{state.errors.name[0]}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" placeholder="Enter your email" className="bg-background/80 rounded-lg"/>
          {state.errors?.email && <p className="text-sm text-destructive mt-1">{state.errors.email[0]}</p>}
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="message">Message</Label>
        <Textarea id="message" name="message" placeholder="Your feedback..." className="min-h-[100px] bg-background/80 rounded-lg"/>
        {state.errors?.message && <p className="text-sm text-destructive mt-1">{state.errors.message[0]}</p>}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
        <RatingField name="starRating" label="How would you rate us?" messages={ratingMessages} value={starRating} onChange={setStarRating} error={state.errors?.starRating?.[0]} />
        <RatingField name="recommendationScore" label="How likely are you to recommend us?" messages={recommendationMessages} value={recommendationScore} onChange={setRecommendationScore} error={state.errors?.recommendationScore?.[0]} />
      </div>

      <Button type="submit" className="w-full rounded-lg" disabled={pending}>
        {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
        Submit Feedback
      </Button>
    </form>
  );
}

function RatingField({ name, label, messages, value, onChange, error }: { name: "starRating" | "recommendationScore", label: string, messages: { [key: number]: string }, value: number, onChange: (value: number) => void, error?: string }) {
  const message = useMemo(() => (value > 0 ? messages[value] : ''), [value, messages]);

  return (
    <div className="space-y-2 text-center">
      <Label htmlFor={name}>{label}</Label>
      <input type="hidden" name={name} value={value} />
      <StarRating value={value} onChange={onChange} className="justify-center" />
      <p className="text-xs text-muted-foreground min-h-[32px] flex items-center justify-center px-2">{message}</p>
      {error && <p className="text-sm text-destructive mt-1">{error}</p>}
    </div>
  )
}
