import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axiosInstance from '../helper/axios';
import { data } from 'autoprefixer';

export const signup = createAsyncThunk('auth/signup', async (authData, thunkAPI) => {
  try {
    const res = await axiosInstance.post('/auth/signup', authData);
    return res.data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data || 'Signup failed');
  }
});

export const login = createAsyncThunk('auth/login', async (credentials, thunkAPI) => {
  try {
    const res = await axiosInstance.post('/auth/login', credentials);
    // Save token only
    localStorage.setItem('token', res.data.token);
    return res.data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data || 'Login failed');
  }
});


export const getUserDetails = createAsyncThunk('auth/getUserDetails', async (_, thunkAPI) => {
  try {
    const res = await axiosInstance.get('/auth/me'); 
    console.log(res.data)
    return res.data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data || 'Fetching user failed');
  }
});

const initialState = {
  auth: null,
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
      state.auth = null;
      state.loading = false;
      state.error = null;
      localStorage.removeItem('token');
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(signup.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(signup.fulfilled, (state, action) => {
        state.loading = false;
        state.auth = action.payload;
      })
      .addCase(signup.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.auth = action.payload;
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(getUserDetails.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getUserDetails.fulfilled, (state, action) => {
        state.loading = false;
        state.auth = action.payload;
      })
      .addCase(getUserDetails.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { logout } = authSlice.actions;
export const selectIsLoggedIn = (state) => !!state.auth.auth;
export default authSlice.reducer;
