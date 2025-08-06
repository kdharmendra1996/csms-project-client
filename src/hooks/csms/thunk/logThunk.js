import { createAsyncThunk } from '@reduxjs/toolkit';
import axiosBackend1 from '../../../api/axiosBackend1';


const BASE = '/ocpp-logs';

export const fetchLogsByChargeBoxId = createAsyncThunk(
  'logs/fetchByChargeBoxId',
  async (chargeBoxId) => {
    const response = await axiosBackend1.get(`${BASE}/${chargeBoxId}`);
    return response.data;
  }
);

export const fetchRecentLogsByChargeBoxId = createAsyncThunk(
  'logs/fetchRecentByChargeBoxId',
  async ({ chargeBoxId, limit = 10 }, { rejectWithValue }) => {
    try {
      const response = await axiosBackend1.get(`${BASE}/${chargeBoxId}/recent`, {
        params: { limit },
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);


export const fetchLogsByChargeBoxIdAndRange = createAsyncThunk(
  'logs/fetchByChargeBoxIdAndRange',
  async ({ chargeBoxId, start, end }) => {
    const response = await axiosBackend1.get(
      `${BASE}/${chargeBoxId}/range`,
      { params: { start, end } }
    );
    return response.data;
  }
);

export const fetchLogById = createAsyncThunk(
  'logs/fetchById',
  async (logId) => {
    const response = await axiosBackend1.get(`${BASE}/log/${logId}`);
    return response.data;
  }
);



export const deleteLog = createAsyncThunk(
  'logs/delete',
  async (logId) => {
    await axiosBackend1.delete(`${BASE}/log/${logId}`);
    return logId;
  }
);
