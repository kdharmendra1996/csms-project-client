import axiosBackend1 from '../../../api/axiosBackend1';
import { toast } from 'react-toastify';
import {
  fetchMembersStart,
  fetchMembersSuccess,
  fetchMemberDetailsSuccess,
  createMemberSuccess,
  updateMemberSuccess,
  deleteMemberSuccess,
  memberOperationFailure,
} from '../slices/memberSlice';

// 1. Fetch overview list
export const fetchMemberOverview = (queryParams = {}) => async (dispatch) => {
  try {
    dispatch(fetchMembersStart());

    // queryParams = { page: 0, size: 10, search: 'John' }
    const response = await axiosBackend1.get('/users/overview');
   // console.log(response.data);
    // Assume response.data = { content: [...], totalPages, totalElements, pageNumber, pageSize }
    
    dispatch(fetchMembersSuccess({
      members: response.data,
      page:0,
      size: response.data.length,
      totalPages: 1,
      totalElements: response.data.length,
    }));
  } catch (error) {
    dispatch(memberOperationFailure(error.message));
    toast.error("Failed to fetch member overview");
  }
};

// 2. Fetch member details
export const fetchMemberDetails = (userId) => async (dispatch) => {
  try {
    dispatch(fetchMembersStart());
    const response = await axiosBackend1.get(`/users/${userId}`);
    dispatch(fetchMemberDetailsSuccess(response.data));
  } catch (error) {
    dispatch(memberOperationFailure(error.message));
    toast.error("Failed to fetch member details");
  }
};

// 3. Create member
export const createMember = (memberForm) => async (dispatch) => {
  try {
    const response = await axiosBackend1.post('/users', memberForm);
    dispatch(createMemberSuccess(response.data));
    toast.success("Member created successfully");
  } catch (error) {
    dispatch(memberOperationFailure(error.message));
    toast.error("Failed to create member");
  }
};

// 4. Update member
export const updateMember = (memberForm) => async (dispatch) => {
  try {
    await axiosBackend1.put('/users', memberForm);
    dispatch(updateMemberSuccess(memberForm));
    toast.success("Member updated successfully");
  } catch (error) {
    dispatch(memberOperationFailure(error.message));
    toast.error("Failed to update member");
  }
};

// 5. Delete member
export const deleteMember = (userId) => async (dispatch) => {
  try {
    if (!userId) {
      throw new Error("User ID is required");
    }

    const response = await axiosBackend1.delete(`/users/${userId}`);
    dispatch(deleteMemberSuccess(userId));

    toast.success("Member deleted successfully");
  } catch (error) {
    const errorMessage =
      error.response?.data?.message || error.message || "Unknown error";
    dispatch(memberOperationFailure(errorMessage));
    toast.error(`Failed to delete member: ${errorMessage}`);
  }
};
