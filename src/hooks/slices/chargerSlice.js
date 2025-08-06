// src/redux/slices/chargerSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  chargers: [],
  charger: null,
  loading: false,
  error: null,
  page: 0,
  size: 10,
  totalPages: 0,
  totalElements: 0,
};

const chargerSlice = createSlice({
  name: 'charger',
  initialState,
  reducers: {
    fetchChargerStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchChargerSuccess: (state, action) => {
      const { content, page, size, totalPages, totalElements } = action.payload;
      state.chargers = content;
      state.page = page;
      state.size = size;
      state.totalPages = totalPages;
      state.totalElements = totalElements;
      state.loading = false;
    },
    fetchChargerFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    setSingleCharger: (state, action) => {
      state.charger = action.payload;
    },
    clearChargerState: () => initialState,
  },
});

export const {
  fetchChargerStart,
  fetchChargerSuccess,
  fetchChargerFailure,
  setSingleCharger,
  clearChargerState,
} = chargerSlice.actions;

export default chargerSlice.reducer;
