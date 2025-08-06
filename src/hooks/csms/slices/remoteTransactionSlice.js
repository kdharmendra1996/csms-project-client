// src/redux/slices/remoteTransactionSlice.js
import { createSlice } from '@reduxjs/toolkit';
import { remoteStartTransaction, remoteStopTransaction } from '../thunk/RemoteActionThunk';

const initialState = {
  loading: false,
  success: false,
  error: null,
  message: '',
};

const remoteTransactionSlice = createSlice({
  name: 'remoteTransaction',
  initialState,
  reducers: {
    clearRemoteTransactionState: (state) => {
      state.loading = false;
      state.success = false;
      state.error = null;
      state.message = '';
    }
  },
  extraReducers: (builder) => {
    builder
      // Remote Start
      .addCase(remoteStartTransaction.pending, (state) => {
        state.loading = true;
        state.success = false;
        state.error = null;
        state.message = '';
      })
      .addCase(remoteStartTransaction.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.message = action.payload?.message || 'Remote start successful';
      })
      .addCase(remoteStartTransaction.rejected, (state, action) => {
        state.loading = false;
        state.success = false;
        state.error = action.payload || 'Remote start failed';
      })

      // Remote Stop
      .addCase(remoteStopTransaction.pending, (state) => {
        state.loading = true;
        state.success = false;
        state.error = null;
        state.message = '';
      })
      .addCase(remoteStopTransaction.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.message = action.payload?.message || 'Remote stop successful';
      })
      .addCase(remoteStopTransaction.rejected, (state, action) => {
        state.loading = false;
        state.success = false;
        state.error = action.payload || 'Remote stop failed';
      });
  }
});

export const { clearRemoteTransactionState } = remoteTransactionSlice.actions;

export default remoteTransactionSlice.reducer;
