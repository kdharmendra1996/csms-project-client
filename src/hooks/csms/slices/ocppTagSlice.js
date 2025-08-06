import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  tags: [],
    tagsid: [],
  tag: null,
  parents:[],
  loading: false,
  error: null,
  page: 0,
  size: 10,
  totalPages: 0,
  totalElements: 0,
};

const OcppTagIdSlice = createSlice({
  name: 'ocppTagId',
  initialState,
  reducers: {
    fetchOcppTagIdStart: (state) => {
      state.loading = true;
      state.error = null;
    },

    fetchOcppTagAllIdSuccess: (state, action) => {
      state.loading = false;
      state.tagsid = action.payload.tagsid;
      
    },
    fetchOcppTagIdSuccess: (state, action) => {
      state.loading = false;
      state.tags = action.payload.tags;
      state.page = action.payload.page;
      state.size = action.payload.size;
      state.totalPages = action.payload.totalPages;
      state.totalElements = action.payload.totalElements;
    },
     fetchOcppParentTagIdSuccess: (state, action) => {
      state.loading = false;
      state.parents = action.payload.parents;
      state.page = action.payload.page;
      state.size = action.payload.size;
      state.totalPages = action.payload.totalPages;
      state.totalElements = action.payload.totalElements;
    },
   
    fetchOcppTagIdFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    setSingleOcppTagId: (state, action) => {
      state.tag = action.payload;
    },
    clearOcppTagIdState: () => initialState,
  },
});

export const {
  fetchOcppTagIdStart,
  fetchOcppTagIdSuccess,
   fetchOcppParentTagIdSuccess,
  fetchOcppTagIdFailure,
  setSingleOcppTagId,
  clearOcppTagIdState,
  fetchOcppTagAllIdSuccess,
} = OcppTagIdSlice.actions;

export default OcppTagIdSlice.reducer;
