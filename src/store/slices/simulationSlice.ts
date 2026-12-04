import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Simulation, SimulationConfig, Question } from '../../types';
import { generateQuestions } from '../../services/geminiService';

interface SimulationState {
  current: Simulation | null;
  status: 'idle' | 'loading' | 'active' | 'corrected';
  error: string | null;
  currentPage: number;
  isCorrected: boolean;
}

const initialState: SimulationState = {
  current: null,
  status: 'idle',
  error: null,
  currentPage: 0,
  isCorrected: false,
};

export const startSimulation = createAsyncThunk(
  'simulation/start',
  async (config: SimulationConfig) => {
    const questions = await generateQuestions(config);
    return { config, questions };
  }
);

const simulationSlice = createSlice({
  name: 'simulation',
  initialState,
  reducers: {
    answerQuestion(state, action: PayloadAction<{ questionIndex: number; answer: string }>) {
      if (!state.current || state.isCorrected) return;
      state.current.questions[action.payload.questionIndex].userAnswer = action.payload.answer;
    },
    setPage(state, action: PayloadAction<number>) {
      state.currentPage = action.payload;
    },
    correctSimulation(state) {
      state.isCorrected = true;
      state.status = 'corrected';
      if (state.current) state.current.finishedAt = new Date().toISOString();
    },
    clearSimulation(state) {
      state.current = null;
      state.status = 'idle';
      state.error = null;
      state.currentPage = 0;
      state.isCorrected = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(startSimulation.pending, (state) => {
        state.status = 'loading';
        state.error = null;
        state.isCorrected = false;
        state.currentPage = 0;
      })
      .addCase(startSimulation.fulfilled, (state, action) => {
        const { config, questions } = action.payload;
        state.current = {
          id: Date.now().toString(),
          config,
          questions: questions.map((q: Question) => ({ ...q, userAnswer: null })),
          startedAt: new Date().toISOString(),
          status: 'active',
        };
        state.status = 'active';
      })
      .addCase(startSimulation.rejected, (state, action) => {
        state.status = 'idle';
        state.error = action.error.message ?? 'Erro ao gerar simulado';
      });
  },
});

export const { answerQuestion, setPage, correctSimulation, clearSimulation } = simulationSlice.actions;
export default simulationSlice.reducer;
