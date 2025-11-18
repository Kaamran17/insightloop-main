"use client";
import { useState, useEffect } from 'react';
import { db } from '@/lib/firebase';
import { collection, onSnapshot, query, orderBy, Timestamp } from 'firebase/firestore';

export type Feedback = {
  id: string;
  name: string;
  email: string;
  message: string;
  starRating: number;
  recommendationScore: number;
  createdAt: Timestamp;
};

export function useFeedback() {
  const [feedbacks, setFeedbacks] = useState<Feedback[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const q = query(collection(db, 'feedback'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const feedbacksData: Feedback[] = [];
      querySnapshot.forEach((doc) => {
        feedbacksData.push({ id: doc.id, ...doc.data() } as Feedback);
      });
      setFeedbacks(feedbacksData);
      setLoading(false);
    }, (err) => {
      setError('Failed to fetch feedback. Please check your connection or Firestore rules.');
      setLoading(false);
      console.error(err);
    });

    return () => unsubscribe();
  }, []);

  return { feedbacks, loading, error };
}
