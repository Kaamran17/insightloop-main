"use client";

import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useState } from 'react';

interface StarRatingProps {
  count?: number;
  value: number;
  onChange: (value: number) => void;
  size?: number;
  className?: string;
  icon?: React.ReactNode;
}

export function StarRating({ 
  count = 5, 
  value, 
  onChange, 
  size = 24, 
  className 
}: StarRatingProps) {
  const [hoverValue, setHoverValue] = useState(0);
  const stars = Array.from({ length: count }, (_, i) => i + 1);

  return (
    <div className={cn("flex items-center gap-1", className)}>
      {stars.map((star) => (
        <button
          type="button"
          key={star}
          onMouseEnter={() => setHoverValue(star)}
          onMouseLeave={() => setHoverValue(0)}
          onClick={() => onChange(star)}
          className="p-1"
          aria-label={`Rate ${star} out of ${count}`}
        >
          <Star
            size={size}
            className={cn(
              "cursor-pointer transition-all duration-200",
              (hoverValue || value) >= star ? 'text-yellow-400 fill-yellow-400' : 'text-muted-foreground/30'
            )}
          />
        </button>
      ))}
    </div>
  );
}
