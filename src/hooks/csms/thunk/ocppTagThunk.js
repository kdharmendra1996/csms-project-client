



import { toast } from 'react-toastify';
import { fetchOcppParentTagIdSuccess, fetchOcppTagIdFailure, fetchOcppTagIdStart,fetchOcppTagAllIdSuccess, fetchOcppTagIdSuccess, setSingleOcppTagId } from '../slices/ocppTagSlice';
import axiosBackend1 from '../../../api/axiosBackend1';



// 1. Get all idTags (List<String>)
export const fetchAllIdTags = () => async (dispatch) => {
  try {
    dispatch(fetchOcppTagIdStart());
    const response = await axiosBackend1.get('/ocpp-tags/all');
   console.log(response.data)
    dispatch(fetchOcppTagAllIdSuccess({
      tagsid: response.data}));
  } catch (error) {
    dispatch(fetchOcppTagIdFailure(error.message));
    toast.error("Failed to fetch all tags");
  }
};

// 14. Get OCPP tag details by idTag (for individual display)
export const fetchOcppTagDetails = (idTag) => async (dispatch) => {
  try {
    dispatch(fetchOcppTagIdStart());

    const response = await axiosBackend1.get(`/ocpp-tags/${idTag}/details`);

    dispatch(setSingleOcppTagId(response.data));


    return response.data; // Optional: return the fetched data
  } catch (error) {
    dispatch(fetchOcppTagIdFailure(error.message));
    toast.error("Failed to fetch tag details");
    throw error; // Optional: rethrow for further handling
  }
};


// 2. Get active idTags
export const fetchActiveIdTags = () => async (dispatch) => {
  try {
    dispatch(fetchOcppTagIdStart());
    const response = await axiosBackend1.get('/ocpp-tags/active');
    //  console.log(response.data)
    dispatch(fetchOcppTagIdSuccess({
      tags: response.data,
      page: 0,
      size: response.data.length,
      totalPages: 1,
      totalElements: response.data.length,
    }));
  } catch (error) {
    dispatch(fetchOcppTagIdFailure(error.message));
    toast.error("Failed to fetch active tags");
  }
};

// 3. Get parent idTags
export const fetchParentIdTags = () => async (dispatch) => {
  try {
    dispatch(fetchOcppTagIdStart());
    const response = await axiosBackend1.get('/ocpp-tags/parent-tags');
    // console.log(response.data)
    dispatch( fetchOcppParentTagIdSuccess({
      parents: response.data,
      page: 0,
      size: response.data.length,
      totalPages: 1,
      totalElements: response.data.length,
    }));
  } catch (error) {
    dispatch(fetchOcppTagIdFailure(error.message));
    toast.error("Failed to fetch parent tags");
  }
};

// 4. Get parent tag of a given idTag
export const fetchParentOfTag = (idTag) => async (dispatch) => {
  try {
    dispatch(fetchOcppTagIdStart());
    const response = await axiosBackend1.get(`/ocpp-tags/parent-of/${idTag}`);
    dispatch(setSingleOcppTagId(response.data));
  } catch (error) {
    dispatch(fetchOcppTagIdFailure(error.message));
    toast.error("Failed to fetch parent tag");
  }
};

// 5. Get authorization data for all tags
export const fetchAllAuthorizationData = () => async (dispatch) => {
  try {
    dispatch(fetchOcppTagIdStart());
    const response = await axiosBackend1.get('/ocpp-tags/authorization-data');
    dispatch(fetchOcppTagIdSuccess({
      tags: response.data,
      page: 0,
      size: response.data.length,
      totalPages: 1,
      totalElements: response.data.length,
    }));
  } catch (error) {
    dispatch(fetchOcppTagIdFailure(error.message));
    toast.error("Failed to fetch authorization data");
  }
};

// 6. Get authorization data for specific tags
export const fetchAuthorizationDataForTags = (idTags) => async (dispatch) => {
  try {
    dispatch(fetchOcppTagIdStart());
    const response = await axiosBackend1.post('/ocpp-tags/authorization-data', idTags);
    dispatch(fetchOcppTagIdSuccess({
      tags: response.data,
      page: 0,
      size: response.data.length,
      totalPages: 1,
      totalElements: response.data.length,
    }));
  } catch (error) {
    dispatch(fetchOcppTagIdFailure(error.message));
    toast.error("Failed to fetch selected authorization data");
  }
};

// 7. Get unknown tags
export const fetchUnknownTags = () => async (dispatch) => {
  try {
    dispatch(fetchOcppTagIdStart());
    const response = await axiosBackend1.get('/ocpp-tags/unknown');
    dispatch(fetchOcppTagIdSuccess({
      tags: response.data,
      page: 0,
      size: response.data.length,
      totalPages: 1,
      totalElements: response.data.length,
    }));
  } catch (error) {
    dispatch(fetchOcppTagIdFailure(error.message));
    toast.error("Failed to fetch unknown tags");
  }
};

// 8. Remove unknown tags
export const removeUnknownTags = (idTags) => async (dispatch) => {
  try {
    await axiosBackend1.delete('/ocpp-tags/unknown', { data: idTags });
    toast.success("Unknown tags removed successfully");
    dispatch(fetchUnknownTags());
  } catch (error) {
    toast.error("Failed to remove unknown tags");
  }
};

// 9. Add OCPP tag
export const addOcppTag = (form) => async (dispatch) => {
  try {
    await axiosBackend1.post('/ocpp-tags', form);
    toast.success("OCPP tag added successfully");
    dispatch(fetchAllIdTags());
  } catch (error) {
    const errorMessage =
      error?.response?.data?.message ||
      error?.response?.data?.error ||
      error?.message ||
      "Failed to add OCPP tag";
      
    console.error("Add OCPP Tag Error:", error);
    toast.error(errorMessage);
  }
};


// 10. Update OCPP tag
export const updateOcppTag = (form) => async (dispatch) => {
  try {
    await axiosBackend1.put('/ocpp-tags', form);
    toast.success("OCPP tag updated successfully");
    dispatch(fetchAllIdTags());
  } catch (error) {
    toast.error("Failed to update OCPP tag");
  }
};

// 11. Delete OCPP tag
export const deleteOcppTag = (idTag) => async (dispatch) => {
  try {
    await axiosBackend1.delete(`/ocpp-tags/${idTag}`);
    toast.success("OCPP tag deleted successfully");
    dispatch(fetchAllIdTags());
  } catch (error) {
    toast.error("Failed to delete OCPP tag");
  }
};

// 12. Add bulk tags (as List<String>)
export const addBulkOcppTags = (idTagList) => async (dispatch) => {
  try {
    await axiosBackend1.post('/ocpp-tags/bulk', idTagList);
    toast.success("Bulk OCPP tags added successfully");
    dispatch(fetchAllIdTags());
  } catch (error) {
    toast.error("Failed to add bulk OCPP tags");
  }
};

// 13. Fetch OCPP tag overview
export const fetchOcppTagOverview = (queryParams) => async (dispatch) => {
  try {
    dispatch(fetchOcppTagIdStart());

    const response = await axiosBackend1.post('/ocpp-tags/overview', queryParams);

    dispatch(fetchOcppTagIdSuccess({
      tags: response.data.ocppTagList,
      page: 0,
      size: response.data.ocppTagList.length,
      totalPages: 1,
      totalElements: response.data.ocppTagList.length,
    }));

    // Optional: You can return extra data if needed (e.g., parentIdTagList or unknownList)
    return response.data;

  } catch (error) {
    dispatch(fetchOcppTagIdFailure(error.message));
    toast.error("Failed to fetch OCPP tag overview");
  }
};

