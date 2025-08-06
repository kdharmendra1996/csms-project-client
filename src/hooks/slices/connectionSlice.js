// src/redux/slices/connectionSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  connections: [],
  connection: null,
  loading: false,
  error: null,
  page: 0,
  size: 10,
  totalPages: 0,
  totalElements: 0,
};

const connectionSlice = createSlice({
  name: 'connection',
  initialState,
  reducers: {
    fetchConnectionStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchConnectionSuccess: (state, action) => {
      const { content, page, size, totalPages, totalElements } = action.payload;
      state.connections = content;
      state.page = page;
      state.size = size;
      state.totalPages = totalPages;
      state.totalElements = totalElements;
      state.loading = false;
    },
    fetchConnectionFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    setSingleConnection: (state, action) => {
      state.connection = action.payload;
    },
    clearConnectionState: () => initialState,
  },
});

export const {
  fetchConnectionStart,
  fetchConnectionSuccess,
  fetchConnectionFailure,
  setSingleConnection,
  clearConnectionState,
} = connectionSlice.actions;

export default connectionSlice.reducer;
