import axios from "axios";

// const API_URL = "http://localhost:8081/api/cognito/auth";

// const login = async (credentials) => {
//   const response = await axios.post(`${API_URL}/login`, credentials, {
//     headers: { "Content-Type": "application/json" },
//     withCredentials: true, // allow HttpOnly refresh cookie
//   });

//   // Persist access token for use in axiosInstance
//   localStorage.setItem("accessToken", response.data.accessToken);

//   return response.data;
// };

const API_URL = "https://t6qpc4ffe9.execute-api.ap-south-1.amazonaws.com/dev";

const login = async (credentials) => {
  const response = await axios.post(`${API_URL}/api/cognito/auth/login`, credentials, {
    headers: { "Content-Type": "application/json" },
    withCredentials: true, // allows sending cookies if backend uses them
  });

  localStorage.setItem("accessToken", response.data.accessToken);

  return response.data;
}

export const authService = {
  login,
};




import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  idToken: null,
  accessToken: null,
  refreshToken: null,
  loading: false,
  error: null,
  isAuthenticated: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginStart(state) {
      state.loading = true;
      state.error = null;
    },
    loginSuccess(state, action) {
      state.loading = false;
      state.isAuthenticated = true;
      state.idToken = action.payload.idToken;
      state.accessToken = action.payload.accessToken;
      state.refreshToken = action.payload.refreshToken;
      state.error = null;
    },
    loginFailure(state, action) {
      state.loading = false;
      state.error = action.payload;
      state.isAuthenticated = false;
      state.idToken = null;
      state.accessToken = null;
      state.refreshToken = null;
    },
    logout(state) {
      state.idToken = null;
      state.accessToken = null;
      state.refreshToken = null;
      state.isAuthenticated = false;
      state.error = null;
    },
  },
});

export const { loginStart, loginSuccess, loginFailure, logout } = authSlice.actions;
export default authSlice.reducer;
