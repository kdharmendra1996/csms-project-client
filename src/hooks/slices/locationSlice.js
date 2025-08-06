import { createSlice } from '@reduxjs/toolkit';
import {
  getAllLocation,
  getLocationById,
  getLocationByLocName,
  createLocation,
  updateLocation,
  deleteLocation,
  getLocationOnlyById,
  getLocationsByAdmin,
  getLocationsByOrgAndAdmin,
  getLocationsByOrgId
} from '../locationThunks';

const initialState = {
  list: [],
  specficLists:[],
  selected: null,
  createStatus: null,
  pagination: {
    pageNumber: 0,
    pageSize: 10,
    totalItems: 0
  },
  loading: false,
  deleting: false,
  error: null
};

const locationSlice = createSlice({
  name: 'locations',
  initialState,
  reducers: {
    clearLocation: (state) => {
      state.selected = null;
      state.error = null;
      state.createStatus = null;
    }
  },
  extraReducers: (builder) => {
    builder

      // 🔹 Get All
      .addCase(getAllLocation.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAllLocation.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload.locations || [];
        state.pagination = {
          pageNumber: action.payload.pageNumber,
          pageSize: action.payload.pageSize,
          totalItems: action.payload.totalItems
        };
      })
      .addCase(getAllLocation.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // 🔹 Get by ID
      .addCase(getLocationById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getLocationById.fulfilled, (state, action) => {
        state.loading = false;
        state.selected = action.payload;
      })
      .addCase(getLocationById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // 🔹 Get by Name
      .addCase(getLocationByLocName.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getLocationByLocName.fulfilled, (state, action) => {
        state.loading = false;
        state.selected = action.payload;
      })
      .addCase(getLocationByLocName.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // 🔹 Create
      .addCase(createLocation.pending, (state) => {
        state.loading = true;
        state.createStatus = 'pending';
        state.error = null;
      })
      .addCase(createLocation.fulfilled, (state, action) => {
        state.loading = false;
        state.createStatus = 'success';
        state.selected = action.payload;
      })
      .addCase(createLocation.rejected, (state, action) => {
        state.loading = false;
        state.createStatus = 'error';
        state.error = action.payload;
      })

      // 🔹 Update
      .addCase(updateLocation.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateLocation.fulfilled, (state, action) => {
        const updated = action.payload;
        state.loading = false;

        if (state.selected?.locationId === updated.locationId) {
          state.selected = updated;
        }

        const index = state.list.findIndex(loc => loc.locationId === updated.locationId);
        if (index !== -1) {
          state.list[index] = updated;
        }
      })
      .addCase(updateLocation.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // 🔹 Get Only by ID 

      .addCase(getLocationsByOrgId.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getLocationsByOrgId.fulfilled, (state, action) => {
  state.loading = false;
  state.specficLists = action.payload.locations || [];
})

      .addCase(getLocationsByOrgId.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(getLocationOnlyById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getLocationOnlyById.fulfilled, (state, action) => {
        state.loading = false;
        state.selected = action.payload;
      })
      .addCase(getLocationOnlyById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // 🔹 Delete
      .addCase(deleteLocation.pending, (state) => {
        state.deleting = true;
        state.error = null;
      })
      .addCase(deleteLocation.fulfilled, (state, action) => {
        state.deleting = false;
        state.list = state.list.filter(loc => loc.locationId !== action.payload);
        if (state.selected?.locationId === action.payload) {
          state.selected = null;
        }
      })
      .addCase(deleteLocation.rejected, (state, action) => {
        state.deleting = false;
        state.error = action.payload;
      })

      // 🔹 Get by Admin
      .addCase(getLocationsByAdmin.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getLocationsByAdmin.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload.locations || [];
        state.pagination = {
          pageNumber: action.payload.pageNumber,
          pageSize: action.payload.pageSize,
          totalItems: action.payload.totalItems
        };
      })
      .addCase(getLocationsByAdmin.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // 🔹 Get by Org & Admin
      .addCase(getLocationsByOrgAndAdmin.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getLocationsByOrgAndAdmin.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload.locations || [];
        state.pagination = {
          pageNumber: action.payload.pageNumber,
          pageSize: action.payload.pageSize,
          totalItems: action.payload.totalItems
        };
      })
      .addCase(getLocationsByOrgAndAdmin.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export const { clearLocation } = locationSlice.actions;
export default locationSlice.reducer;
