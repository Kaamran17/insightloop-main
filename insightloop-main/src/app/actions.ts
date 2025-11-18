"use server";

import { db } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp, deleteDoc, doc } from 'firebase/firestore';
import { z } from 'zod';
import { revalidatePath } from 'next/cache';

const feedbackSchema = z.object({
  name: z.string().min(1, 'Kindly enter your name.'),
  email: z.string().email('Kindly enter a valid email address.').min(1, 'Kindly enter your email.'),
  message: z.string().min(1, 'Kindly enter a message.'),
  starRating: z.coerce.number().min(1, 'Kindly give a rating.'),
  recommendationScore: z.coerce.number().min(1, 'Kindly give a recommendation score.'),
});

export async function submitFeedback(prevState: any, formData: FormData) {
  const data = Object.fromEntries(formData.entries());
  const parsed = feedbackSchema.safeParse(data);

  if (!parsed.success) {
    return {
      message: 'Invalid form data.',
      errors: parsed.error.flatten().fieldErrors,
      success: false,
    };
  }

  try {
    await addDoc(collection(db, 'feedback'), {
      ...parsed.data,
      createdAt: serverTimestamp(),
    });

    revalidatePath('/');
    revalidatePath('/dashboard');
    return { success: true, message: 'Feedback submitted successfully!', errors: undefined };
  } catch (error) {
    console.error(error);
    return { success: false, message: 'An unexpected error occurred.', errors: undefined };
  }
}

export async function deleteFeedback(id: string) {
  try {
    if (!id) throw new Error("ID is required");
    await deleteDoc(doc(db, 'feedback', id));
    revalidatePath('/dashboard');
    return { success: true, message: 'Feedback deleted.' };
  } catch (error) {
    console.error(error);
    return { success: false, message: 'Failed to delete feedback.' };
  }
}
