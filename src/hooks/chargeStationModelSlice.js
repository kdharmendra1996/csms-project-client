import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';
import axiosInstance from '../api/axiosInstance';

const BASE_URL = "/api/charge-station-models";

// ==========================
// Thunks (Async Actions)
// ==========================

// Create
export const createChargeStationModel = createAsyncThunk(
  'chargeStationModel/create',
  async (modelData, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(BASE_URL, modelData);
      return response.data;
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Failed to create charge station model');
      return rejectWithValue(error.response?.data);
    }
  }
);

// Fetch paginated list
export const fetchChargeStationModelsPaged = createAsyncThunk(
  'chargeStationModel/fetchPaged',
  async ({ page, size }, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get(`${BASE_URL}/paged?page=${page}&size=${size}`);
      return res.data;
    } catch (err) {
      toast.error('Failed to fetch charge station models');
      return rejectWithValue(err.response?.data || 'Error');
    }
  }
);

// Fetch by ID
export const getChargeStationModelById = createAsyncThunk(
  'chargeStationModel/getById',
  async ({ modelId, createdAt }, { rejectWithValue }) => {
    try {
      const encodedDate = encodeURIComponent(new Date(createdAt).toISOString());
      const response = await axiosInstance.get(`${BASE_URL}/${modelId}?createdAt=${encodedDate}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch model');
    }
  }
);

// Update (Super Admin)
export const updateChargeModelBySuperAdmin = createAsyncThunk(
  'chargeStationModel/updateBySuperAdmin',
  async ({ pesId, modelId, createdAt, dto }, { rejectWithValue }) => {
    try {
      const encodedDate = encodeURIComponent(new Date(createdAt).toISOString());
      const url = `${BASE_URL}/pess/${pesId}/${modelId}?createdAt=${encodedDate}`;
      const { data } = await axiosInstance.put(url, dto);
      toast.success('Charge station model updated successfully!');
      return data;
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Super Admin update failed');
      return rejectWithValue(error?.response?.data?.message || 'Super Admin update failed');
    }
  }
);

export const getModelInfo = createAsyncThunk(
  'chargeStationModel/getModelInfo',
  async (modelId, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get(`/api/charge-station-models/info/${modelId}`);
      return response.data; // Expected to be ChargeStationModelResponseDto[]
    } catch (error) {
      const message = error?.response?.data?.message || 'Failed to fetch model info';
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);



export const deleteChargeModel = createAsyncThunk(
  'chargeStationModel/delete',
  async ({ modelId, createdAt }, { rejectWithValue }) => {
    try {
      const response = await await axiosInstance.delete(
  `${BASE_URL}/${encodeURIComponent(createdAt)}/${modelId}`
);

      toast.success('Model deleted successfully');
      return modelId; // Return modelId to remove from Redux state if needed
    } catch (error) {
      const message = error?.response?.data || 'Failed to delete model';
      toast.error(message);
      return rejectWithValue(message);
    }
  }
)

// Fetch by PES ID (Paged)
export const fetchChargeModelsByPesId = createAsyncThunk(
  'chargeStationModel/fetchByPesId',
  async ({ pesId, page = 0, size = 10 }, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get(`${BASE_URL}/paged/pes`, {
        params: { pesId, page, size }
      });
      return res.data;
    } catch (err) {
      toast.error('Failed to fetch models by PES ID');
      return rejectWithValue(err.response?.data || 'Error');
    }
  }
);

// Fetch by Admin ID (Paged)
export const fetchChargeModelsByAdminId = createAsyncThunk(
  'chargeStationModel/fetchByAdminId',
  async ({ pesId, createdBy, page = 0, size = 10 }, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get(`${BASE_URL}/paged/admin`, {
        params: { pesId, createdBy, page, size }
      });
      return res.data;
    } catch (err) {
      toast.error('Failed to fetch models for Admin');
      return rejectWithValue(err.response?.data || 'Error');
    }
  }
);



// ==========================
// Slice
// ==========================
const chargeStationModelSlice = createSlice({
  name: 'chargeStationModel',
  initialState: {
    loading: false,
    error: null,
    success: false,
    model: null,
    models: [],
     modelInfoList: [],
    page: 0,
    size: 10,
    totalPages: 0,
    totalElements: 0,
  },
  reducers: {
    clearModelState: (state) => {
      state.loading = false;
      state.error = null;
      state.success = false;
      state.model = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Create
      .addCase(createChargeStationModel.pending, (state) => {
        state.loading = true;
        state.success = false;
        state.error = null;
      })
      .addCase(createChargeStationModel.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.model = action.payload;
      })
      .addCase(createChargeStationModel.rejected, (state, action) => {
        state.loading = false;
        state.success = false;
        state.error = action.payload || 'Error occurred';
      })

      // Fetch Paged
      .addCase(fetchChargeStationModelsPaged.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchChargeStationModelsPaged.fulfilled, (state, action) => {
        state.loading = false;
        state.models = action.payload.content;
        state.page = action.payload.page;
        state.size = action.payload.size;
        state.totalPages = action.payload.totalPages;
        state.totalElements = action.payload.totalElements;
      })
      .addCase(fetchChargeStationModelsPaged.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to fetch data';
      })

      // Get by ID
      .addCase(getChargeStationModelById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getChargeStationModelById.fulfilled, (state, action) => {
        state.loading = false;
        state.model = action.payload;
      })
      .addCase(getChargeStationModelById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Update
      .addCase(updateChargeModelBySuperAdmin.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateChargeModelBySuperAdmin.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.model = action.payload;
      })
      .addCase(updateChargeModelBySuperAdmin.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to update';
      })

      .addCase(getModelInfo.pending, (state) => {
  state.loading = true;
  state.error = null;
})
.addCase(getModelInfo.fulfilled, (state, action) => {
  state.loading = false;
  state.modelInfoList = action.payload;
})
.addCase(getModelInfo.rejected, (state, action) => {
  state.loading = false;
  state.error = action.payload;
})


      // Delete
      .addCase(deleteChargeModel.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteChargeModel.fulfilled, (state, action) => {
        state.loading = false;
        state.models = state.models.filter(model => model.modelId !== action.payload);
      })
      .addCase(deleteChargeModel.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
            // Fetch by PES ID
      .addCase(fetchChargeModelsByPesId.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchChargeModelsByPesId.fulfilled, (state, action) => {
        state.loading = false;
        state.models = action.payload.content;
        state.page = action.payload.page;
        state.size = action.payload.size;
        state.totalPages = action.payload.totalPages;
        state.totalElements = action.payload.totalElements;
      })
      .addCase(fetchChargeModelsByPesId.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Fetch by Admin ID
      .addCase(fetchChargeModelsByAdminId.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchChargeModelsByAdminId.fulfilled, (state, action) => {
        state.loading = false;
        state.models = action.payload.content;
        state.page = action.payload.page;
        state.size = action.payload.size;
        state.totalPages = action.payload.totalPages;
        state.totalElements = action.payload.totalElements;
      })
      .addCase(fetchChargeModelsByAdminId.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

  },
});

export const { clearModelState } = chargeStationModelSlice.actions;
export default chargeStationModelSlice.reducer;
