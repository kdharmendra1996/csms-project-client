import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  statuses: [],
  status: null,
  loading: false,
  error: null,
  page: 0,
  size: 10,
  totalPages: 0,
  totalElements: 0,
};

const connectorStatusSlice = createSlice({
  name: 'connectorStatus',
  initialState,
  reducers: {
    fetchConnectorStatusStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchConnectorStatusesSuccess: (state, action) => {
      state.loading = false;
      state.statuses = action.payload.statuses;
      state.page = action.payload.page;
      state.size = action.payload.size;
      state.totalPages = action.payload.totalPages;
      state.totalElements = action.payload.totalElements;
    },
    fetchConnectorStatusByIdSuccess: (state, action) => {
      state.loading = false;
      state.status = action.payload;
    },
    fetchConnectorStatusFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    clearConnectorStatusState: () => initialState,
  },
});

export const {
  fetchConnectorStatusStart,
  fetchConnectorStatusesSuccess,
  fetchConnectorStatusByIdSuccess,
  fetchConnectorStatusFailure,
  clearConnectorStatusState,
} = connectorStatusSlice.actions;

export default connectorStatusSlice.reducer;
