import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  loading: false,
  error: null,
  bundle: null,
  bundles: [], 
  pagedBundles: {
    content: [],
    page: 0,
    size: 10,
    totalPages: 0,
    totalElements: 0,
  },
};

const chargeBundleSlice = createSlice({
  name: 'chargerBundles',
  initialState,
  reducers: {
    fetchChargerBundleStart(state) {
      state.loading = true;
      state.error = null;
    },
    fetchChargerBundleSuccess(state) {
      state.loading = false;
      state.error = null;
    },
    fetchChargerBundleFailure(state, action) {
      state.loading = false;
      state.error = action.payload;
    },
    setSingleBundle(state, action) {
      state.loading = false;
      state.bundle = action.payload;
    },
    setAllBundles(state, action) {
      state.loading = false;
      state.bundles = action.payload;
    },
    setPagedBundles(state, action) {
      state.loading = false;
      state.pagedBundles = action.payload;
    },
  },
});

export const {
  fetchChargerBundleStart,
  fetchChargerBundleSuccess,
  fetchChargerBundleFailure,
  setSingleBundle,
  setAllBundles,
  setPagedBundles,
  
} = chargeBundleSlice.actions;

export default chargeBundleSlice.reducer;
