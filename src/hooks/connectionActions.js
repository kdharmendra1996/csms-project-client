// src/redux/actions/connectionActions.js
import axiosInstance from '../api/axiosInstance';
import {
  fetchConnectionStart,
  fetchConnectionSuccess,
  fetchConnectionFailure,
  setSingleConnection,
} from './slices/connectionSlice';

// Fetch all connections
export const fetchAllConnections = () => async (dispatch) => {
  dispatch(fetchConnectionStart());
  try {
    const res = await axiosInstance.get('/api/connections');
    dispatch(fetchConnectionSuccess({
      content: res.data,
      page: 0,
      size: res.data.length,
      totalPages: 1,
      totalElements: res.data.length,
    }));
  } catch (err) {
    dispatch(fetchConnectionFailure(err.response?.data?.message || 'Failed to fetch connections'));
  }
};

// Fetch connection by ID
export const fetchConnectionById = (chargeBoxId) => async (dispatch) => {
  dispatch(fetchConnectionStart());
  try {
    const res = await axiosInstance.get(`/api/connections/${chargeBoxId}`);
   
    dispatch(setSingleConnection(res.data));
  } catch (err) {
    dispatch(fetchConnectionFailure(err.response?.data?.message || 'Failed to fetch connection'));
  }
};


// Delete a connection
export const deleteConnection = (connectionId, chargeBoxId) => async (dispatch) => {
  dispatch(fetchConnectionStart());
  try {
    await axiosInstance.delete(`/api/connections/${connectionId}/${chargeBoxId}`);
    dispatch(fetchAllConnections());
  } catch (err) {
    dispatch(fetchConnectionFailure(err.response?.data?.message || 'Failed to delete connection'));
  }
};
