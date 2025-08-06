import { createSlice } from '@reduxjs/toolkit';
import {
  fetchTariffById,
  createTariff,
  deleteTariff,
  fetchTariffsPaged,
  updateTariff,
} from '../tariffActions';

const initialState = {
  tariff: null,
  tariffs: [],              
  page: 0,
  size: 10,
  totalElements: 0,
  totalPages: 0,
  lastPage: false,
  loading: false,
  error: null,
  success: false,
};


const tariffSlice = createSlice({
  name: 'tariff',
  initialState,
  reducers: {
    clearTariffState: (state) => {
      state.tariff = null;
      state.loading = false;
      state.error = null;
      state.success = false;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchTariffById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTariffById.fulfilled, (state, action) => {
        state.tariff = action.payload;
        state.loading = false;
      })
      .addCase(fetchTariffById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Create
      .addCase(createTariff.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(createTariff.fulfilled, (state, action) => {
        state.tariff = action.payload;
        state.loading = false;
        state.success = true;
      })
      .addCase(createTariff.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.success = false;
      })
// Fetch Paged
.addCase(fetchTariffsPaged.pending, (state) => {
  state.loading = true;
  state.error = null;
})
.addCase(fetchTariffsPaged.fulfilled, (state, action) => {
  const { content, page, size, totalElements, totalPages, lastPage } = action.payload;
  state.tariffs = content;
  state.page = page;
  state.size = size;
  state.totalElements = totalElements;
  state.totalPages = totalPages;
  state.lastPage = lastPage;
  state.loading = false;
})
.addCase(fetchTariffsPaged.rejected, (state, action) => {
  state.loading = false;
  state.error = action.payload;
})
// Update
.addCase(updateTariff.pending, (state) => {
  state.loading = true;
  state.error = null;
  state.success = false;
})
.addCase(updateTariff.fulfilled, (state, action) => {
  state.tariff = action.payload;
  state.loading = false;
  state.success = true;
})
.addCase(updateTariff.rejected, (state, action) => {
  state.loading = false;
  state.error = action.payload;
  state.success = false;
})

      // Delete
      .addCase(deleteTariff.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteTariff.fulfilled, (state) => {
        state.loading = false;
        state.tariff = null;
      })
      .addCase(deleteTariff.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearTariffState } = tariffSlice.actions;
export default tariffSlice.reducer;
