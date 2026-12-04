import { configureStore } from '@reduxjs/toolkit';
import simulationReducer from './slices/simulationSlice';
import gamificationReducer from './slices/gamificationSlice';
import reviewReducer from './slices/reviewSlice';
import objectiveReducer from './slices/objectiveSlice';

export const store = configureStore({
  reducer: {
    simulation: simulationReducer,
    gamification: gamificationReducer,
    review: reviewReducer,
    objective: objectiveReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
