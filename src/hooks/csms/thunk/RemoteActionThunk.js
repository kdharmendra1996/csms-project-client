// src/redux/thunks/remoteStartTransactionThunk.js
import { createAsyncThunk } from '@reduxjs/toolkit';
import axiosInstance from '../../../api/axiosBackend1';

export const remoteStartTransaction = createAsyncThunk(
  'chargePoint/remoteStartTransaction',
  async (params, thunkAPI) => {
    try {
      const response = await axiosInstance.post('/charge-point/remote-start', params);
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || 'Remote start failed');
    }
  }
);


export const remoteStopTransaction = createAsyncThunk(
  'chargePoint/remoteStopTransaction',
  async (params, thunkAPI) => {
    try {
      const response = await axiosInstance.post('/charge-point/remote-stop', params);
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || 'Remote stop failed');
    }
  }
);