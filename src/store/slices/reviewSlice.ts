import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { ReviewItem, Question } from '../../types';

interface ReviewState {
  queue: ReviewItem[];
}

function nextInterval(repetitions: number, result: 'correct' | 'wrong'): number {
  if (result === 'wrong') return 1;
  const intervals = [3, 7, 14, 30, 60];
  return intervals[Math.min(repetitions, intervals.length - 1)];
}

const initialState: ReviewState = { queue: [] };

const reviewSlice = createSlice({
  name: 'review',
  initialState,
  reducers: {
    addToReview(state, action: PayloadAction<{ question: Question; result: 'correct' | 'wrong' }>) {
      const { question, result } = action.payload;
      const existing = state.queue.find((r) => r.questionId === question.id);
      const interval = nextInterval(existing?.repetitions ?? 0, result);
      const nextDate = new Date(Date.now() + interval * 86400000).toISOString();

      if (existing) {
        existing.lastResult = result;
        existing.interval = interval;
        existing.nextReviewAt = nextDate;
        existing.repetitions = result === 'correct' ? existing.repetitions + 1 : 0;
      } else {
        state.queue.push({
          questionId: question.id,
          question,
          nextReviewAt: nextDate,
          interval,
          repetitions: 0,
          lastResult: result,
        });
      }
    },
    loadReview(_state, action: PayloadAction<ReviewItem[]>) {
      return { queue: action.payload };
    },
  },
});

export const { addToReview, loadReview } = reviewSlice.actions;
export default reviewSlice.reducer;
