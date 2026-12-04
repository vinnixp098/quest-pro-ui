import { useCallback } from 'react';
import { useAppDispatch, useAppSelector } from './useStore';
import { addXP, incrementCombo, resetCombo, updateStreak, incrementDailyGoal } from '../store/slices/gamificationSlice';
import { addToReview } from '../store/slices/reviewSlice';
import type { Question } from '../types';

export function useAnswerFeedback() {
  const dispatch = useAppDispatch();
  const combo = useAppSelector((s) => s.gamification.combo);

  const comboMultiplier = combo >= 10 ? 5 : combo >= 5 ? 3 : combo >= 3 ? 2 : 1;

  const processAnswer = useCallback(
    (question: Question, answer: string) => {
      const isCorrect = answer === question.correctAnswer;
      const isDifficult = question.difficulty === 'hard';

      let xp = 10; // base: responder
      if (isCorrect) {
        xp += isDifficult ? 20 : 10;
        xp *= comboMultiplier;
        dispatch(incrementCombo());
      } else {
        dispatch(resetCombo());
      }

      dispatch(addXP(xp));
      dispatch(incrementDailyGoal());
      dispatch(updateStreak());
      dispatch(addToReview({ question, result: isCorrect ? 'correct' : 'wrong' }));

      return { isCorrect, xpEarned: xp, comboMultiplier };
    },
    [dispatch, comboMultiplier]
  );

  return { processAnswer, combo, comboMultiplier };
}
