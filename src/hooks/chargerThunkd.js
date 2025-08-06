import axiosInstance from '../api/axiosInstance';
import { toast } from 'react-toastify';
import {
  startLoading,
  setCharger,
  setChargers,
  setPagedChargers,
  setError,
  operationSuccess,
} from './slices/chargerSlices';

// POST: Create
export const createChargerBundle = (bundleData) => async (dispatch) => {
  try {
    dispatch(startLoading());
    await axiosInstance.post('/api/charger-bundles/bundle', bundleData);
    dispatch(operationSuccess());

    // ✅ Return success indicator
    return { success: true };
  } catch (err) {
    const errorMessage = err.response?.data?.message || 'Failed to create bundle';
    dispatch(setError(errorMessage));

    // ✅ Return error for caller
    return { error: { message: errorMessage } };
  }
};

// PUT: Update
export const updateChargerBundle = (locId, chargeBoxId, formData) => async (dispatch) => {
  try {
    dispatch(startLoading());
    
    await axiosInstance.put(`/api/charger-bundles/bundle/${locId}/${chargeBoxId}`, formData);

    dispatch(operationSuccess());
    toast.success('Charger bundle updated successfully');
  } catch (err) {
    const msg = err.response?.data?.message || 'Failed to update bundle';
    dispatch(setError(msg));
    toast.error(msg);
  }
};



// DELETE: Delete
export const deleteChargerBundle = (locationId, chargeBoxId) => async (dispatch) => {
  console.log('locId',locationId,'chargeBoxId',chargeBoxId)
  try {
    dispatch(startLoading());
    await axiosInstance.delete(`/api/charger-bundles/bundle/${locationId}/${chargeBoxId}`);
    dispatch(operationSuccess());
  } catch (err) {
    dispatch(setError(err.response?.data?.message || 'Failed to delete bundle'));
  }
};

// GET: Single Charger
export const fetchChargerByLocationAndId = (locationId, chargeBoxId) => async (dispatch) => {
  try {
    dispatch(startLoading());
    const { data } = await axiosInstance.get(
      `/api/charger-bundles/single/${locationId}/${chargeBoxId}`
    );
    dispatch(setCharger(data));
  } catch (err) {
    dispatch(setError(err.response?.data?.message || 'Failed to fetch charger'));
  }
};

// GET: Admin Chargers (non-paged)
export const fetchAdminChargers = () => async (dispatch) => {
  try {
    dispatch(startLoading());
    const { data } = await axiosInstance.get('/api/charger-bundles/only');
    dispatch(setChargers(data));
  } catch (err) {
    dispatch(setError(err.response?.data?.message || 'Failed to fetch chargers'));
  }
};

// GET: All paginated chargers
export const fetchChargersPaged = (page = 0, size = 10) => async (dispatch) => {
  try {
    dispatch(startLoading());
    const { data } = await axiosInstance.get('/api/charger-bundles/only/paged', {
      params: { page, size },
    });
    dispatch(setPagedChargers(data));
  } catch (err) {
    dispatch(setError(err.response?.data?.message || 'Failed to fetch paged chargers'));
  }
};

// GET: By OrgId paged (super admin)
export const fetchChargersByOrgIdPaged = (orgId, page = 0, size = 10) => async (dispatch) => {
  try {
    dispatch(startLoading());
    const { data } = await axiosInstance.get(`/api/charger-bundles/paged/org/${orgId}`, {
      params: { page, size },
    });
    dispatch(setPagedChargers(data));
  } catch (err) {
    dispatch(setError(err.response?.data?.message || 'Failed to fetch org paged chargers'));
  }
};

export const fetchAllChargersPaged = (page = 0, size = 10) => async (dispatch) => {
  try {
    dispatch(startLoading());
    const { data } = await axiosInstance.get('/api/charger-bundles/all/paged', {
      params: { page, size },
    });
    console.log(data)
    dispatch(setPagedChargers(data));
  } catch (err) {
    dispatch(setError(err.response?.data?.message || 'Failed to fetch all paged chargers'));
  }
};

export const fetchChargersForLocation = (locationId, page = 0, size = 10) => async (dispatch) => {
  try {
    dispatch(startLoading());
    const { data } = await axiosInstance.get(`/api/charger-bundles/location/${locationId.locationId}`);

    dispatch(setChargers(data));
  } catch (err) {
    dispatch(setError(err.response?.data?.message || 'Failed to fetch chargers for location'));
  }
};
