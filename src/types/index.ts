export interface Alternative {
  letter: string;
  text: string;
}

export interface Question {
  id: number;
  subject: string;
  text: string;
  options: Alternative[];
  correctAnswer: string;
  explanation: string;
  difficulty?: 'easy' | 'medium' | 'hard';
  discipline?: string;
  topic?: string;
  examBoard?: string;
  year?: number;
  userAnswer?: string | null;
}

export interface SimulationConfig {
  theme: string;
  examBoard: string;
  quantity: number;
  instructions: string;
  apiKey: string;
}

export interface Simulation {
  id: string;
  config: SimulationConfig;
  questions: Question[];
  startedAt: string;
  finishedAt?: string;
  timeUsed?: number;
  status: 'idle' | 'loading' | 'active' | 'corrected';
}

export interface SimulationResult {
  simulationId: string;
  correct: number;
  wrong: number;
  unanswered: number;
  percent: number;
  timeUsed: number;
  xpEarned: number;
  maxCombo: number;
  byDiscipline: Record<string, { correct: number; total: number }>;
}

export interface ReviewItem {
  questionId: number;
  question: Question;
  nextReviewAt: string;
  interval: number; // days
  repetitions: number;
  lastResult: 'correct' | 'wrong';
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlockedAt?: string;
  condition: string;
}

export interface UserProgress {
  xp: number;
  level: number;
  streak: number;
  lastStudyDate: string;
  totalQuestions: number;
  totalCorrect: number;
  totalSimulations: number;
  achievements: string[];
  dailyGoalProgress: number;
  dailyGoalTarget: number;
}

export interface GamificationState {
  xp: number;
  level: number;
  xpToNextLevel: number;
  streak: number;
  combo: number;
  maxCombo: number;
  lastStudyDate: string | null;
  dailyGoalProgress: number;
  dailyGoalTarget: number;
  achievements: Achievement[];
  unlockedAchievements: string[];
}

export interface Objective {
  id: string;
  exam: string;
  area: string;
  role?: string;
  institution?: string;
  program?: string;
  targetYear: number;
  disciplines: string[];
}

export interface PerformanceEntry {
  date: string;
  correct: number;
  total: number;
  discipline?: string;
}

export interface FilterConfig {
  exam?: string;
  area?: string;
  role?: string;
  institution?: string;
  program?: string;
  discipline?: string;
  topic?: string;
  examBoard?: string;
  year?: number;
  difficulty?: 'easy' | 'medium' | 'hard';
  quantity: number;
}
