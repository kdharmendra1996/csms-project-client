import {createAsyncThunk } from '@reduxjs/toolkit';
import axiosInstance from '../api/axiosInstance';


const BASE_URL = "/api/organizations"



export const getOrganizationByOrgId = createAsyncThunk(
  'organizations/getByOrgId',
  async ({ orgId }, thunkAPI) => {
    try {
      const res = await axiosInstance.get(`${BASE_URL}/one/id/${orgId}`);
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(getError(error));
    }
  }
);


export const getOrganizationsByOrgType = createAsyncThunk(
  'organizations/getByOrgType',
  async ({ orgType }, thunkAPI) => {
    try {
      const res = await axiosInstance.get(`${BASE_URL}?orgType=${orgType}`);
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(getError(error));
    }
  }
);


export const getVisibleOrganizationsByOrgType = createAsyncThunk(
  'organizations/getVisibleOrganizationsByOrgType',
  async ({ pesId, adminId, orgType }, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get('/api/organizations/visible/by-orgType', {
        params: { pesId, adminId, orgType },
      });
      console.log("console",res.data)
      return res.data; // plain list of organizations
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);



export const getOrganizationsVisibleToAdmin = createAsyncThunk(
  'organizations/getOrganizationsVisibleToAdmin',
  async ({ pesId, adminId, page = 0, size = 10 }, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get(
        `/api/organizations/visible-to-admin`,
        { params: { pesId, adminId, page, size } }
      );
      console.log(res.data);
      return res.data; // Paged response
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);







// Get all organizations (paged)
export const getAllOrganizationsPaged = createAsyncThunk(
  'organization/getAllOrganizationsPaged',
  async ({ page = 0, size = 10 }, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get(`${BASE_URL}/paged?page=${page}&size=${size}`);
      return res.data;
    } catch (error) {
      return rejectWithValue(error.response.data || error.message);
    }
  }
);

// Get organizations by Super Admin (paged)
export const getOrganizationsByPesIdPaged = createAsyncThunk(
  'organization/getOrganizationsByPesIdPaged',
  async ({ pesId, page = 0, size = 10 }, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get(`${BASE_URL}/paged/super-admin/${pesId}?page=${page}&size=${size}`);
      return res.data;
    } catch (error) {
      return rejectWithValue(error.response.data || error.message);
    }
  }
);

// Get organizations by Admin (paged)
export const getOrganizationsByAdminIdPaged = createAsyncThunk(
  'organization/getOrganizationsByAdminIdPaged',
  async ({ pesId, adminId, page = 0, size = 10 }, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get(`${BASE_URL}/paged/admin/${adminId}?pesId=${pesId}&page=${page}&size=${size}`);
      return res.data;
    } catch (error) {
      return rejectWithValue(error.response.data || error.message);
    }
  }
);

// Create organization by super admin using DTO
export const createOrgBySuperAdmin = createAsyncThunk(
  'organization/createOrgBySuperAdmin',
  async ({ pesId, adminId, dto, selectedFile }, { rejectWithValue }) => {
    try {
      const formData = new FormData();
      formData.append("dto", new Blob([JSON.stringify(dto)], { type: "application/json" }));
      if (selectedFile) {
        formData.append("image", selectedFile);
      }

      const res = await axiosInstance.post(
        `${BASE_URL}/dto/super-admin?pesId=${pesId}&adminId=${adminId}`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      return res.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);




// Create organization by admin using DTO
export const createOrgByAdmin = createAsyncThunk(
  'organization/createOrgByAdmin',
  async ({ pesId, createdBy, dto, selectedFile }, { rejectWithValue }) => {
    try {
      const formData = new FormData();
      formData.append("dto", new Blob([JSON.stringify(dto)], { type: "application/json" }));
      if (selectedFile) {
        formData.append("image", selectedFile);
      }

      const res = await axiosInstance.post(
        `${BASE_URL}/dto/admin?pesId=${pesId}&adminId=${createdBy}`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      return res.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);


export const deleteOrganizationBySuperAdmin = createAsyncThunk(
  'organization/deleteOrganizationBySuperAdmin',
  async ({ orgId, createdDate, pesId }, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.delete(
        `${BASE_URL}/super-admin/${orgId}/${createdDate}?pesid=${pesId}`
      );
      return res.data; // message
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);


export const deleteOrganizationByAdmin = createAsyncThunk(
  'organization/deleteOrganizationByAdmin',
  async ({ orgId, createdDate, pesId, createdBy }, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.post(
        `${BASE_URL}/admin/delete`,
        { orgId, createdDate, pesId, createdBy }
      );
      return res.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);




export const getAdminCount = createAsyncThunk(
  'organization/getAdminCount',
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get(`${BASE_URL}/admin-count`);
      return res.data; // count as number
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const getAdminCountBySuperAdmin = createAsyncThunk(
  'organization/getAdminCountBySuperAdmin',
  async (pesid, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get(`${BASE_URL}/admin-count/SUPER__ADMIN/${pesid}`);
      return res.data; // count as number
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const updateOrganizationBySuperAdmin = createAsyncThunk(
  'organization/updateOrganizationBySuperAdmin',
  async ({ pesId, orgId, dto }, { rejectWithValue }) => {
    try {
      const url = `${BASE_URL}/super-admin/pes/${pesId}/org/${orgId}`;
      const { data } = await axiosInstance.put(url, dto); // JSON payload
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Super Admin update failed');
    }
  }
);

export const updateOrganizationByAdmin = createAsyncThunk(
  'organization/updateOrganizationByAdmin',
  async ({ pesId, adminId, orgId, dto }, { rejectWithValue }) => {
    try {
      const url = `${BASE_URL}/admin/pes/${pesId}/adminId/${adminId}/orgId/${orgId}`;
      const { data } = await axiosInstance.put(url, dto); // JSON payload
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Admin update failed');
    }
  }
);

export const loadPerticularAdminOrganisation = createAsyncThunk(
  'organization/loadPerticularAdminOrganisation',
  async ({ pesId, adminId, pageNumber = 0, pageSize = 10 }, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get(
        `/api/organizations/admin/pes/${pesId}/adminOrg/${adminId}`,
        {
          params: { pageNumber, pageSize },
        }
      );
      return res.data;
    } catch (error) {
      console.error("Error loading admin organization:", error);
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const fetchOrgSummaries = createAsyncThunk(
  'organization/fetchOrgSummaries',
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get('/api/organizations/org-summaries');
      return res.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || 'Server Error');
    }
  }
);
