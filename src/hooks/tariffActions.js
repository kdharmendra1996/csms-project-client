import { createAsyncThunk } from '@reduxjs/toolkit';

import {
  FETCH_TARIFF,
  CREATE_TARIFF,
  DELETE_TARIFF,
  FETCH_TARIFFS_PAGED,
  UPDATE_TARIFF,
} from './type/tariffTypes';
import axiosInstance from '../api/axiosInstance';

// ✅ Async Actions
export const fetchTariffById = createAsyncThunk(
  FETCH_TARIFF,
  async (tariffId, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get(`/api/tariffs/${tariffId}`);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

export const createTariff = createAsyncThunk(
  CREATE_TARIFF,
  async (formData, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.post(`/api/tariffs`, formData);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
)

export const updateTariff = createAsyncThunk(
  UPDATE_TARIFF,
  async ({ tariffId, updatedData }, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.put(`/api/tariffs/${tariffId}`, updatedData);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

export const fetchTariffsPaged = createAsyncThunk(
  FETCH_TARIFFS_PAGED,
  async ({ page = 0, size = 10 }, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get(`/api/tariffs/paged?page=${page}&size=${size}`);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);


export const deleteTariff = createAsyncThunk(
  DELETE_TARIFF,
  async (tariffId, { rejectWithValue }) => {
    try {
      await axiosInstance.delete(`/api/tariffs/${tariffId}`);
      return tariffId;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);
