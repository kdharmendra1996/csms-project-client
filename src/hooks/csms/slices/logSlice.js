import { createSlice } from '@reduxjs/toolkit';
import {
  fetchLogsByChargeBoxId,
  fetchLogsByChargeBoxIdAndRange,
  fetchLogById,

  deleteLog,
  fetchRecentLogsByChargeBoxId,
} from '../thunk/logThunk';

const logSlice = createSlice({
  name: 'logs',
  initialState: {
    logs: [],
    selectedLog: null,
    status: 'idle',
    error: null,
  },
  reducers: {
    clearSelectedLog: (state) => {
      state.selectedLog = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchLogsByChargeBoxId.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchLogsByChargeBoxId.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.logs = action.payload;
      })
      .addCase(fetchRecentLogsByChargeBoxId.pending, (state) => {
  state.status = 'loading';
})
.addCase(fetchRecentLogsByChargeBoxId.fulfilled, (state, action) => {
  state.status = 'succeeded';
  state.logs = action.payload;
})

      .addCase(fetchLogsByChargeBoxIdAndRange.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.logs = action.payload;
      })
      .addCase(fetchLogById.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.selectedLog = action.payload;
      })
    //   .addCase(saveLog.fulfilled, (state, action) => {
    //     state.status = 'succeeded';
    //     state.logs.push(action.payload); // optional if backend returns log
    //   })
      .addCase(deleteLog.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.logs = state.logs.filter(log => log.logId !== action.payload);
      })
      .addMatcher(
        (action) => action.type.endsWith('/rejected'),
        (state, action) => {
          state.status = 'failed';
          state.error = action.error.message;
        }
      );
  },
});

export const { clearSelectedLog } = logSlice.actions;

export default logSlice.reducer;
