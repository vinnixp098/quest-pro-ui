import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Objective } from '../../types';

interface ObjectiveState {
  current: Objective | null;
}

const initialState: ObjectiveState = { current: null };

const objectiveSlice = createSlice({
  name: 'objective',
  initialState,
  reducers: {
    setObjective(_state, action: PayloadAction<Objective>) {
      return { current: action.payload };
    },
    clearObjective() {
      return { current: null };
    },
  },
});

export const { setObjective, clearObjective } = objectiveSlice.actions;
export default objectiveSlice.reducer;
