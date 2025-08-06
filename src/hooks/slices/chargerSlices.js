import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  chargers: [],
  charger: null,
  loading: false,
  error: null,
  pagedChargers: {
    content: [],
    page: 0,
    size: 10,
    totalPages: 0,
    totalElements: 0,
  },
};

const chargerSlice = createSlice({
  name: 'chargers',
  initialState,
  reducers: {
    startLoading: (state) => {
      state.loading = true;
      state.error = null;
    },
    setCharger: (state, action) => {
      state.charger = action.payload;
      state.loading = false;
    },
    setChargers: (state, action) => {
      state.chargers = action.payload;
      state.loading = false;
    },
    setPagedChargers: (state, action) => {
      state.pagedChargers = action.payload;
      state.loading = false;
    },
    operationSuccess: (state) => {
      state.loading = false;
    },
    setError: (state, action) => {
      state.error = action.payload;
      state.loading = false;
    },
  },
});

export const {
  startLoading,
  setCharger,
  setChargers,
  setPagedChargers,
  operationSuccess,
  setError,
} = chargerSlice.actions;

export default chargerSlice.reducer;
