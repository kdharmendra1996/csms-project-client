// src/store/utils/reduxUtils.js

export const handlePending = (state) => {
  state.loading = true;
  state.error = null;
};

export const handleRejected = (state, action) => {
  state.loading = false;
  state.error = action.payload || 'Something went wrong';
};

export const handleFulfilledList = (state, action) => {
  state.loading = false;
  state.organizations = action.payload.content || [];
  state.totalElements = action.payload.totalElements || 0;
  state.totalPages = action.payload.totalPages || 0;
  state.currentPage = action.payload.page || 0;
};

export const handleFulfilledSingle = (state, action) => {
  state.loading = false;
  state.organization = action.payload;
};

export const handleFulfilledVisibleOrgs = (state, action) => {
  state.loading = false;
  state.visibleOrganizationsByOrgType = action.payload;
};
