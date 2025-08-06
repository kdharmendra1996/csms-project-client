import { toast } from 'react-toastify';
import {
  userRequest,
  userSuccess,
  userFailure,
  setUsers,
  setUser,
  clearUser,
  setPaginatedUsers,
} from '../hooks/sliceUsers';
import axiosInstance from '../api/axiosInstance';

// Utility function for error message extraction
const getErrorMessage = (error) =>
  error?.response?.data?.message || error?.message || 'Something went wrong';

// hooks/userActions.js


export const createUserWithOrg = ({ pesId, adminId, orgId, json }) => async (dispatch) => {
  try {
    dispatch(userRequest());

    const { data } = await axiosInstance.post(
      `/api/users/${pesId}/adminUser/${adminId}/org/${orgId}`,
      json,
      { headers: { "Content-Type": "application/json" } }
    );

    dispatch(userSuccess(data));
    toast.success("User created successfully");
  } catch (error) {
    const msg = getErrorMessage(error);
    dispatch(userFailure(msg));
    toast.error(msg || "Failed to create user");
  }
};





// Create Admin or Operator (SUPER_ADMIN)
export const createAdminOrOperator = (pesId, adminId, userData) => async (dispatch) => {
  try {
    dispatch(userRequest());

    const { data } = await axiosInstance.post(
      `/api/users/${pesId}/adminUser/${adminId}`,
      userData
    );

    dispatch(userSuccess(data));
    toast.success("Admin/Operator created successfully");

    return data;
  } catch (error) {
    const msg = error.response?.data?.message || "Something went wrong";
    toast.error(msg);
    dispatch(userFailure(msg));
  }
};


// Create Staff (by ADMIN)
export const createStaffByAdmin = (creatorId, userData) => async (dispatch) => {
  try {
    dispatch(userRequest());
    const { data } = await axiosInstance.post(`/api/users/staff?creatorId=${creatorId}`, userData);
    toast.success('Staff created successfully');
    dispatch(userSuccess(data));
  } catch (error) {
    const msg = getErrorMessage(error);
    toast.error(msg);
    dispatch(userFailure(msg));
  }
};

// Get user by userId
export const fetchUserById = (userId) => async (dispatch) => {
  try {
    dispatch(userRequest());
    const { data } = await axiosInstance.get(`/api/users/${userId}`);
    console.log("Single User",data)
    dispatch(setUser(data));
  } catch (error) {
    dispatch(userFailure(getErrorMessage(error)));
  }
};

// Get user by userId and createdAt
export const fetchUserByIdAndCreatedAt = (userId, createdAt) => async (dispatch) => {
  try {
    dispatch(userRequest());
    const { data } = await axiosInstance.get(`/api/users/${userId}/createdAt`, {
      params: { createdAt },
    });
    dispatch(setUser(data));
  } catch (error) {
    dispatch(userFailure(getErrorMessage(error)));
  }
};

// Get users by orgId
export const fetchUsersByOrg = (orgId) => async (dispatch) => {
  try {
    dispatch(userRequest());
    const { data } = await axiosInstance.get(`/api/users/org/${orgId}`);
    dispatch(setUsers(data));
  } catch (error) {
    dispatch(userFailure(getErrorMessage(error)));
  }
};

// Get users by role
export const fetchUsersByRole = (role) => async (dispatch) => {
  try {
    dispatch(userRequest());
    const { data } = await axiosInstance.get(`/api/users/role/${role}`);
    dispatch(setUsers(data));
  } catch (error) {
    dispatch(userFailure(getErrorMessage(error)));
  }
};


// Get paginated users by role
export const fetchUsersByRolePaged = (role, page = 0, size = 10) => async (dispatch) => {
  try {
    dispatch(userRequest());

    const { data } = await axiosInstance.get(`/api/users/paged/role/${role}`, {
      params: { page, size },
    });

    dispatch(setPaginatedUsers(data));
  } catch (error) {
    const msg = getErrorMessage(error);
    toast.error(msg);
    dispatch(userFailure(msg));
  }
};


// Get user by PES ID
export const fetchUserByPesId = (pesId) => async (dispatch) => {
  try {
    dispatch(userRequest());
    const { data } = await axiosInstance.get(`/api/users/pes/${pesId}`);
    console.log("Operator",data)
    dispatch(setUser(data));
  } catch (error) {
    dispatch(userFailure(getErrorMessage(error)));
  }
};

// Get paginated users by PES ID
export const fetchUsersByPesIdPaged = (pesId, page = 0, size = 10) => async (dispatch) => {
  try {
    dispatch(userRequest());
    const { data } = await axiosInstance.get(`/api/users/pes/${pesId}/paged`, {
      params: { page, size },
    });
    dispatch(setPaginatedUsers(data));
  } catch (error) {
    dispatch(userFailure(getErrorMessage(error)));
  }
};

export const fetchUsersByAdminPaged = (pesId, adminId, page = 0, size = 10) => async (dispatch) => {
  try {
    dispatch(userRequest());
    const { data } = await axiosInstance.get(`/api/users/paged-by-admin`, {
      params: { pesId, adminId, page, size },
    }); 
    dispatch(setPaginatedUsers(data));
  } catch (error) {
    dispatch(userFailure(getErrorMessage(error)));
  }
};

// Update User
export const updateUser = (userId, updatedUser) => async (dispatch) => {
  try {
    dispatch(userRequest());
    const { data } = await axiosInstance.put(`/api/users/${userId}`, updatedUser);
    toast.success('User updated successfully');
    dispatch(userSuccess(data));
  } catch (error) {
    const msg = getErrorMessage(error);
    toast.error(msg);
    dispatch(userFailure(msg));
  }
};

// Delete User by userId and createdAt
export const deleteUser = (pesId, userId, createdAt) => async (dispatch) => {
  try {
    dispatch(userRequest());

    await axiosInstance.delete(`/api/users/${pesId}/${userId}`, {
      params: { createdAt },
    });

    toast.success("User deleted successfully");
    dispatch(clearUser());
  } catch (error) {
    const msg = getErrorMessage(error);
    toast.error(`${msg}`);
    dispatch(userFailure(msg));
  }
};
// Delete User Completely (DynamoDB + Cognito)
export const deleteUserCompletely = (pesId) => async (dispatch) => {
  try {
    dispatch(userRequest());
    await axiosInstance.delete(`/api/users/delete-complete?pesId=${pesId}`);
    toast.success('User deleted from DynamoDB and Cognito');
    dispatch(clearUser());
  } catch (error) {
    const msg = getErrorMessage(error);
    toast.error(msg);
    dispatch(userFailure(msg));
  }
};
