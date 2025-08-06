
import { createSlice } from '@reduxjs/toolkit';

const chargePointSlice = createSlice({
  name: 'chargePoint',
  initialState: {
    loading: false,
    error: null,
    success: null,
  },
  reducers: {
    clearChargePointState: (state) => {
      state.loading = false;
      state.error = null;
      state.success = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(remoteStartTransaction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(remoteStartTransaction.fulfilled, (state, action) => {
        state.loading = false;
        state.success = action.payload;
      })
      .addCase(remoteStartTransaction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(remoteStopTransaction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(remoteStopTransaction.fulfilled, (state, action) => {
        state.loading = false;
        state.success = action.payload;
      })
      .addCase(remoteStopTransaction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearChargePointState } = chargePointSlice.actions;
export default chargePointSlice.reducer;
