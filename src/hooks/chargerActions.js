import axios from 'axios';
import axiosInstance from '../api/axiosInstance';
import {
  fetchChargerStart,
  fetchChargerSuccess,
  fetchChargerFailure,
  setSingleCharger,
} from './chargerSlice';

export const getChargersByOrg = (page = 0, size = 10) => async (dispatch) => {
  try {
    dispatch(fetchChargerStart());
    const { data } = await axiosInstance.get(`/chargers/org?page=${page}&size=${size}`);
    dispatch(fetchChargerSuccess(data));
  } catch (error) {
    dispatch(fetchChargerFailure(error.message));
  }
};

export const getAllChargers = (page = 0, size = 10) => async (dispatch) => {
  try {
    dispatch(fetchChargerStart());
    const { data } = await axiosInstance.get(`/chargers/paged?page=${page}&size=${size}`);
    dispatch(fetchChargerSuccess(data));
  } catch (error) {
    dispatch(fetchChargerFailure(error.message));
  }
};
export const getChargersByLocation = (locationId, page = 0, size = 10) => async (dispatch) => {
  try {
    dispatch(fetchChargerStart());
    const { data } = await axiosInstance.get(`/chargers/location/${locationId}?page=${page}&size=${size}`);
    dispatch(fetchChargerSuccess(data));
  } catch (error) {
    dispatch(fetchChargerFailure(error.message));
  }
};

export const getSingleCharger = (orgId, chargerId) => async (dispatch) => {
  try {
    dispatch(fetchChargerStart());
    const { data } = await axiosInstance.get(`/chargers/${orgId}/${chargerId}`);
    dispatch(setSingleCharger(data));
  } catch (error) {
    dispatch(fetchChargerFailure(error.message));
  }
};

export const createCharger = (payload) => async (dispatch) => {
  try {
    await axiosInstance.post(`/chargers`, payload);
    dispatch(getChargersByOrg()); // refresh list after creation
  } catch (error) {
    dispatch(fetchChargerFailure(error.message));
  }
};

export const updateCharger = (payload) => async (dispatch) => {
  try {
    await axiosInstance.put(`/chargers`, payload);
    dispatch(getChargersByOrg());
  } catch (error) {
    dispatch(fetchChargerFailure(error.message));
  }
};
