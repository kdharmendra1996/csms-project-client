import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  loading: false,
  user: null,
  users: [],
  totalElements: 0,
  totalPages: 0,
  page: 0,
  size: 10,
  error: null,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    userRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    userSuccess: (state, action) => {
      state.loading = false;
      state.user = action.payload;
    },
    userFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    setUsers: (state, action) => {
      state.loading = false;
      state.users = action.payload;
    },
    setPaginatedUsers: (state, action) => {
      state.loading = false;
      state.users = action.payload.content;
      state.totalElements = action.payload.totalElements;
      state.totalPages = action.payload.totalPages;
      state.page = action.payload.page;
      state.size = action.payload.size;
    },
    setUser: (state, action) => {
      state.loading = false;
      state.user = action.payload;
    },
    clearUser: (state) => {
      state.loading = false;
      state.user = null;
      state.users = [];
      state.totalElements = 0;
      state.totalPages = 0;
      state.page = 0;
      state.size = 10;
      state.error = null;
    },
  },
});

export const {
  userRequest,
  userSuccess,
  userFailure,
  setUsers,
  setPaginatedUsers,
  setUser,
  clearUser,
} = userSlice.actions;

export default userSlice.reducer;
