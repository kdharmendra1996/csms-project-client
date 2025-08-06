

import { createAsyncThunk } from '@reduxjs/toolkit';
import axiosInstance from '../api/axiosInstance';

const BASE_URL = '/api/locations';

const handleError = (error, fallbackMessage) =>
  error.response?.data || error.message || fallbackMessage;

// 1. Get all locations by PES ID
export const getAllLocation = createAsyncThunk(
  'locations/getAll',
  async ({ pesId, page = 0, size = 10 }, thunkAPI) => {
    try {
      const res = await axiosInstance.get(`${BASE_URL}/pes/${pesId}?page=${page}&size=${size}`);
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(handleError(error, 'Failed to fetch locations.'));
    }
  }
);
export const getAllLocationsByRole = createAsyncThunk(
  'locations/getAll',
  async ({ page = 0, size = 10 }, thunkAPI) => {
    try {
      const response = await axiosInstance.get(`${BASE_URL}/all`, {
        params: { page, size },
      });
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        handleError(error, 'Failed to fetch locations.')
      );
    }
  }
);
// 2. Get a single location by composite ID
export const getLocationById = createAsyncThunk(
  'locations/getById',
  async ({ pesId, adminId, orgId, locationId }, thunkAPI) => {
    try {
      const res = await axiosInstance.get(`${BASE_URL}/pes${pesId}/${adminId}/${orgId}/${locationId}`);
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(handleError(error, 'Failed to fetch location by ID'));
    }
  }
);

// 3. Get location by name
export const getLocationByLocName = createAsyncThunk(
  'locations/getByName',
  async (locationName, thunkAPI) => {
    try {
      const encodedName = encodeURIComponent(locationName);
      const res = await axiosInstance.get(`${BASE_URL}/pes/name/${encodedName}`);
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(handleError(error, 'Failed to fetch location by name'));
    }
  }
);

// 4. Create location
export const createLocation = createAsyncThunk(
  'locations/create',
  async ({ pesId, adminId, orgId, dto }, thunkAPI) => {
    try {
      const res = await axiosInstance.post(`${BASE_URL}/pes/${pesId}/${adminId}/${orgId}`, dto);
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(handleError(error, 'Failed to create location'));
    }
  }
);

// 5. Update location
export const updateLocation = createAsyncThunk(
  'locations/update',
  async ({ pesId, adminId, orgId, locationId, formData }, thunkAPI) => {
    try {
      const res = await axiosInstance.put(
        `${BASE_URL}/pes/update/${pesId}/${adminId}/${orgId}/${locationId}`,
        formData
      );
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(handleError(error, 'Failed to update location'));
    }
  }
);

// 6. Get location by only ID
// 6. Get location by only ID
export const getLocationOnlyById = createAsyncThunk(
  'locations/getOnlyById',
  async (locationId, thunkAPI) => {
    try {
      const res = await axiosInstance.get(`${BASE_URL}/pes/location/${locationId}`);
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(handleError(error, 'Failed to fetch location by ID'));
    }
  }
);


// 7. Get locations by admin
export const getLocationsByAdmin = createAsyncThunk(
  'locations/getByAdmin',
  async ({ pesId, adminId, page = 0, size = 10 }, thunkAPI) => {
    try {
      const res = await axiosInstance.get(
        `${BASE_URL}/pes/admin?pesId=${pesId}&adminId=${adminId}&page=${page}&size=${size}`
      );
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(handleError(error, 'Failed to fetch locations by admin'));
    }
  }
);

// 8. Get locations by organization and admin
export const getLocationsByOrgAndAdmin = createAsyncThunk(
  'locations/getByOrgAndAdmin',
  async ({ pesId, adminId, orgId, page = 0, size = 10 }, thunkAPI) => {
    try {
      const res = await axiosInstance.get(
        `${BASE_URL}/pes/org-admin?pesId=${pesId}&adminId=${adminId}&orgId=${orgId}&page=${page}&size=${size}`
      );
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(handleError(error, 'Failed to fetch locations by org and admin'));
    }
  }
);

// export const getLocationsByOrgId = createAsyncThunk(
//   'locations/getByOrgId',
//   async ({ orgId }, thunkAPI) => {
//     try {
//     const res = await axiosInstance.get(`http://localhost:8081/api/locations/pes/org/${orgId}`);

//        console.log(res.data)
//       return res.data;
     
//     } catch (error) {
//       return thunkAPI.rejectWithValue(
//         handleError(error, 'Failed to fetch locations by organization ID')
//       );
//     }
//   }
// );

export const getLocationsByOrgId = createAsyncThunk(
  'locations/getByOrgId',
  async ({ orgId }, thunkAPI) => {
    try {
      const res = await axiosInstance.get(`${BASE_URL}/pes/org/${orgId}`);
      console.log(res.data); // helpful for debugging
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        handleError(error, 'Failed to fetch locations by organization ID')
      );
    }
  }
);




// 9. Delete location
export const deleteLocation = createAsyncThunk(
  'locations/delete',
  async ({ pesId, orgId, locationId }, thunkAPI) => {
    try {
      await axiosInstance.delete(`${BASE_URL}/pes/${pesId}/${orgId}/${locationId}`);
      return locationId;
    } catch (error) {
      return thunkAPI.rejectWithValue(handleError(error, 'Failed to delete location'));
    }
  }
);
