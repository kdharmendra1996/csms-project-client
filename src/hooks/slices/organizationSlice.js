import { createSlice } from '@reduxjs/toolkit';
import { createOrgByAdmin, createOrgBySuperAdmin, deleteOrganizationByAdmin, deleteOrganizationBySuperAdmin,
   fetchOrgSummaries, getAllOrganizationsPaged, 
   getOrganizationByOrgId, getOrganizationsByAdminIdPaged, getOrganizationsByOrgType, getOrganizationsByPesIdPaged, getOrganizationsVisibleToAdmin, getVisibleOrganizationsByOrgType, loadPerticularAdminOrganisation, updateOrganizationByAdmin, updateOrganizationBySuperAdmin } from '../organizationThunks';



// Initial state
const initialState = {
  organizations: [],
  visibleOrganizationsByOrgType: [],
  organization: null,
  loading: false,
  error: null,
  totalElements: 0,
  totalPages: 0,
  currentPage: 0,
  totalAdmins: 0,
  totalAdminsBySuperAdmin: 0,
};


// Slice
const organizationSlice = createSlice({
  name: 'organization',
  initialState,
  reducers: {
    clearOrganizationState: (state) => {
      state.organizations = [];
      state.organization = null;
      state.loading = false;
      state.error = null;
      state.totalElements = 0;
      state.totalPages = 0;
      state.currentPage = 0;
    },
  },
  extraReducers: (builder) => {
    builder

      // Get All Paged
      .addCase(getAllOrganizationsPaged.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAllOrganizationsPaged.fulfilled, (state, action) => {
        state.loading = false;
        state.organizations = action.payload.content;
        state.totalElements = action.payload.totalElements;
        state.totalPages = action.payload.totalPages;
        state.currentPage = action.payload.page;
      })
      .addCase(getAllOrganizationsPaged.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(loadPerticularAdminOrganisation.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loadPerticularAdminOrganisation.fulfilled, (state, action) => {
        state.loading = false;
        // Append if paginating
        if (action.payload.page === 0) {
          state.organizations = action.payload.content;
        } else {
          state.organizations = [...state.organizations, ...action.payload.content];
        }
        state.totalElements = action.payload.totalElements;
        state.totalPages = action.payload.totalPages;
        state.currentPage = action.payload.page;
      })

      .addCase(loadPerticularAdminOrganisation.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(getOrganizationsVisibleToAdmin.pending, (state) => {
        state.loading = true;
      })
      .addCase(getOrganizationsVisibleToAdmin.fulfilled, (state, action) => {
        state.loading = false;
        state.organizations = action.payload.content;
        state.totalElements = action.payload.totalElements;
        state.totalPages = action.payload.totalPages;
        state.currentPage = action.payload.page;
      })

      .addCase(getOrganizationsVisibleToAdmin.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(getVisibleOrganizationsByOrgType.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getVisibleOrganizationsByOrgType.fulfilled, (state, action) => {
        state.loading = false;
        state.visibleOrganizationsByOrgType = action.payload; // plain list
      })
      .addCase(getVisibleOrganizationsByOrgType.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

     
       .addCase(getOrganizationByOrgId.pending, (state) => {
      state.loading = true;
      state.error = null;
    })
    .addCase(getOrganizationByOrgId.fulfilled, (state, action) => {
      state.loading = false;
      state.organization = action.payload;
    })
    .addCase(getOrganizationByOrgId.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    })
      // Get Organizations by OrgType
      .addCase(getOrganizationsByOrgType.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getOrganizationsByOrgType.fulfilled, (state, action) => {
        state.loading = false;
        state.visibleOrganizationsByOrgType = action.payload;
      })
      .addCase(getOrganizationsByOrgType.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Get by Pes ID Paged
      .addCase(getOrganizationsByPesIdPaged.pending, (state) => {
        state.loading = true;
      })
      .addCase(getOrganizationsByPesIdPaged.fulfilled, (state, action) => {
        state.loading = false;
        state.organizations = action.payload.content;
        state.totalElements = action.payload.totalElements;
        state.totalPages = action.payload.totalPages;
        state.currentPage = action.payload.page;
      })
      .addCase(getOrganizationsByPesIdPaged.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchOrgSummaries.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchOrgSummaries.fulfilled, (state, action) => {
        state.organizations = action.payload;
        state.loading = false;
      })
      .addCase(fetchOrgSummaries.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })


      // Get by Admin ID Paged
      .addCase(getOrganizationsByAdminIdPaged.pending, (state) => {
        state.loading = true;
      })
      .addCase(getOrganizationsByAdminIdPaged.fulfilled, (state, action) => {
        state.loading = false;
        state.organizations = action.payload.content;
        state.totalElements = action.payload.totalElements;
        state.totalPages = action.payload.totalPages;
        state.currentPage = action.payload.page;
      })
      .addCase(getOrganizationsByAdminIdPaged.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Create by Super Admin
      .addCase(createOrgBySuperAdmin.pending, (state) => {
        state.loading = true;
      })
      .addCase(createOrgBySuperAdmin.fulfilled, (state, action) => {
        state.loading = false;
        state.organization = action.payload;
      })
      .addCase(createOrgBySuperAdmin.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Create by Admin
      .addCase(createOrgByAdmin.pending, (state) => {
        state.loading = true;
      })
      .addCase(createOrgByAdmin.fulfilled, (state, action) => {
        state.loading = false;
        state.organization = action.payload;
      })
      .addCase(createOrgByAdmin.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Delete Organization
      .addCase(deleteOrganizationBySuperAdmin.pending, (state) => {
        state.loading = true;
      })
      .addCase(deleteOrganizationBySuperAdmin.fulfilled, (state, action) => {
        state.loading = false;
        state.organizations = state.organizations.filter(
          (org) => org.orgId !== action.meta.arg.orgId
        );
      })
      .addCase(deleteOrganizationBySuperAdmin.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Delete Organization by Admin
      .addCase(deleteOrganizationByAdmin.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteOrganizationByAdmin.fulfilled, (state, action) => {
        state.loading = false;

        // Remove deleted organization from the list
        state.organizations = state.organizations.filter(
          (org) => org.orgId !== action.meta.arg.orgId
        );
      })
      .addCase(deleteOrganizationByAdmin.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to delete organization";
      })

      // // Count All Admins
      // .addCase(getAdminCount.pending, (state) => {
      //   state.loading = true;
      // })
      // .addCase(getAdminCount.fulfilled, (state, action) => {
      //   state.loading = false;
      //   state.totalAdmins = action.payload;
      // })
      // .addCase(getAdminCount.rejected, (state, action) => {
      //   state.loading = false;
      //   state.error = action.payload;
      // })

      // // Count Admins by Super Admin
      // .addCase(getAdminCountBySuperAdmin.pending, (state) => {
      //   state.loading = true;
      // })
      // .addCase(getAdminCountBySuperAdmin.fulfilled, (state, action) => {
      //   state.loading = false;
      //   state.totalAdminsBySuperAdmin = action.payload;
      // })
      // .addCase(getAdminCountBySuperAdmin.rejected, (state, action) => {
      //   state.loading = false;
      //   state.error = action.payload;
      // })
      // Update Organization by Super Admin
      .addCase(updateOrganizationBySuperAdmin.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateOrganizationBySuperAdmin.fulfilled, (state, action) => {
        state.loading = false;
        state.organization = action.payload;
      })
      .addCase(updateOrganizationBySuperAdmin.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Update Organization by Admin
      .addCase(updateOrganizationByAdmin.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateOrganizationByAdmin.fulfilled, (state, action) => {
        state.loading = false;
        state.organization = action.payload;
      })
      .addCase(updateOrganizationByAdmin.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      ;
  },
});

export const { clearOrganizationState } = organizationSlice.actions;
export default organizationSlice.reducer;
