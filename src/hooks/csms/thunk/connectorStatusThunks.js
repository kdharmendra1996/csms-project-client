import {
  fetchConnectorStatusStart,
  fetchConnectorStatusesSuccess,
  fetchConnectorStatusByIdSuccess,
  fetchConnectorStatusFailure,
} from '../slices/ConnectorStatusSlice';
import axiosBackend1 from '../../../api/axiosBackend1';
import { toast } from 'react-toastify';

// Fetch paginated connector statuses
export const fetchConnectorStatuses = (chargeBoxId) => async (dispatch) => {
  try {
    dispatch(fetchConnectorStatusStart());
    const response = await axiosBackend1.get(`/connector-status/${chargeBoxId}`);
    dispatch(fetchConnectorStatusesSuccess({
      statuses: response.data,
      page: 0,
      size: response.data.length,
      totalPages: 1,
      totalElements: response.data.length,
    }));
  } catch (error) {
    dispatch(fetchConnectorStatusFailure(error.message));
  }
};

// Fetch a single status by ID
export const fetchConnectorStatusById = (id) => async (dispatch) => {
  try {
    dispatch(fetchConnectorStatusStart());
    const { data } = await axiosBackend1.get(`/connector-status/${id}`);
    dispatch(fetchConnectorStatusByIdSuccess(data));
  } catch (error) {
    dispatch(fetchConnectorStatusFailure(error.response?.data?.message || error.message));
    toast.error(error.response?.data?.message || 'Failed to fetch connector status');
  }
};
