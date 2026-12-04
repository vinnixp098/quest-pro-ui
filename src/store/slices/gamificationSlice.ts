import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { GamificationState, Achievement } from '../../types';

const ACHIEVEMENTS: Achievement[] = [
  { id: 'first_question', title: 'Primeira Questão', description: 'Respondeu sua primeira questão', icon: '🎯', condition: 'totalQuestions >= 1' },
  { id: 'streak_3', title: 'Sequência de 3', description: '3 dias seguidos estudando', icon: '🔥', condition: 'streak >= 3' },
  { id: 'streak_7', title: 'Semana Completa', description: '7 dias seguidos estudando', icon: '⚡', condition: 'streak >= 7' },
  { id: 'combo_5', title: 'Combo x5', description: '5 acertos consecutivos', icon: '💥', condition: 'combo >= 5' },
  { id: 'level_5', title: 'Nível 5', description: 'Atingiu o nível 5', icon: '⭐', condition: 'level >= 5' },
  { id: 'simulation_10', title: 'Veterano', description: 'Completou 10 simulados', icon: '🏆', condition: 'totalSimulations >= 10' },
];

function xpForLevel(level: number) {
  return level * 500;
}

const initialState: GamificationState = {
  xp: 0,
  level: 1,
  xpToNextLevel: 500,
  streak: 0,
  combo: 0,
  maxCombo: 0,
  lastStudyDate: null,
  dailyGoalProgress: 0,
  dailyGoalTarget: 20,
  achievements: ACHIEVEMENTS,
  unlockedAchievements: [],
};

const gamificationSlice = createSlice({
  name: 'gamification',
  initialState,
  reducers: {
    addXP(state, action: PayloadAction<number>) {
      state.xp += action.payload;
      while (state.xp >= state.xpToNextLevel) {
        state.xp -= state.xpToNextLevel;
        state.level += 1;
        state.xpToNextLevel = xpForLevel(state.level);
      }
    },
    incrementCombo(state) {
      state.combo += 1;
      if (state.combo > state.maxCombo) state.maxCombo = state.combo;
    },
    resetCombo(state) {
      state.combo = 0;
    },
    updateStreak(state) {
      const today = new Date().toDateString();
      const last = state.lastStudyDate;
      if (last === today) return;
      const yesterday = new Date(Date.now() - 86400000).toDateString();
      state.streak = last === yesterday ? state.streak + 1 : 1;
      state.lastStudyDate = today;
    },
    incrementDailyGoal(state) {
      state.dailyGoalProgress = Math.min(state.dailyGoalProgress + 1, state.dailyGoalTarget);
    },
    resetDailyGoal(state) {
      state.dailyGoalProgress = 0;
    },
    unlockAchievement(state, action: PayloadAction<string>) {
      if (!state.unlockedAchievements.includes(action.payload)) {
        state.unlockedAchievements.push(action.payload);
        const ach = state.achievements.find((a) => a.id === action.payload);
        if (ach) ach.unlockedAt = new Date().toISOString();
      }
    },
    loadGamification(_state, action: PayloadAction<GamificationState>) {
      return action.payload;
    },
  },
});

export const {
  addXP,
  incrementCombo,
  resetCombo,
  updateStreak,
  incrementDailyGoal,
  resetDailyGoal,
  unlockAchievement,
  loadGamification,
} = gamificationSlice.actions;

export { xpForLevel };
export default gamificationSlice.reducer;
