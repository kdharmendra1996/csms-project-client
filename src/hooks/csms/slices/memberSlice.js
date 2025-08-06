// src/redux/slices/memberSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  members: [],             // renamed from users
  memberDetails: null,     // renamed from userDetails
  loading: false,
  error: null,
  page: 0,
  size: 10,
  totalPages: 0,
  totalElements: 0,
};

const memberSlice = createSlice({
  name: 'members',
  initialState,
  reducers: {
    fetchMembersStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchMembersSuccess: (state, action) => {
      state.members = action.payload.members;
      state.page = action.payload.page;
      state.size = action.payload.size;
      state.totalPages = action.payload.totalPages;
      state.totalElements = action.payload.totalElements;
      state.loading = false;
      state.error = null;
    },
    fetchMemberDetailsSuccess: (state, action) => {
      state.loading = false;
      state.memberDetails = action.payload;
    },
    createMemberSuccess: (state, action) => {
      state.loading = false;
      state.members.push(action.payload);
    },
    updateMemberSuccess: (state, action) => {
      state.loading = false;
      state.members = state.members.map(member =>
        member.userId === action.payload.userId ? action.payload : member
      );
    },
    deleteMemberSuccess: (state, action) => {
      state.loading = false;
      state.members = state.members.filter(member => member.userId !== action.payload);
    },
    memberOperationFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    clearMemberError: (state) => {
      state.error = null;
    },
  },
});

export const {
  fetchMembersStart,
  fetchMembersSuccess,
  fetchMemberDetailsSuccess,
  createMemberSuccess,
  updateMemberSuccess,
  deleteMemberSuccess,
  memberOperationFailure,
  clearMemberError,
} = memberSlice.actions;

export default memberSlice.reducer;
