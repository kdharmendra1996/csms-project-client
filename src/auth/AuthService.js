

import axios from "axios";

const API_URL = import.meta.env.VITE_BACKEND_URL;

// ----------------------------
// LOGIN
// ----------------------------
export const login = async (username, password) => {
  try {
    const res = await axios.post(`${API_URL}/api/cognito/auth/login`, {
      email: username,
      password,
    });

    const data = res.data;
    localStorage.setItem("accessToken", data.accessToken);
    localStorage.setItem("idToken", data.idToken);
    localStorage.setItem("expiresIn", data.expiresIn);
    return data;
  } catch (error) {
    const errMsg =
      error.response?.data?.error || "Login failed. Please check credentials.";
    throw new Error(errMsg);
  }
};

// ----------------------------
// REFRESH TOKEN (uses Cookie)
// ----------------------------
export const refreshToken = async () => {
  try {
    const res = await axios.post(`${API_URL}/api/cognito/auth/refresh-token`, null, {
      withCredentials: true, // Important to include cookie!
    });

    const data = res.data;
    localStorage.setItem("accessToken", data.accessToken);
    return data.accessToken;
  } catch (err) {
    console.error("Refresh failed", err);
    logout();
    return null;
  }
};

// ----------------------------
// LOGOUT
// ----------------------------
export const logout = async () => {
  try {
    await axios.post(`${API_URL}/api/cognito/auth/logout`, null, {
      withCredentials: true,
    });
  } catch (err) {
    console.warn("Logout error (ignoring):", err);
  }

  localStorage.removeItem("accessToken");
  localStorage.removeItem("idToken");
  localStorage.removeItem("expiresIn");

  window.location.href = "/";
};

// ----------------------------
// REQUEST RESET PASSWORD CODE
// ----------------------------
export const requestPasswordReset = async (email) => {
  try {
    const res = await axios.post(`${API_URL}/api/cognito/auth/reset-password-request`, {
      email,
    });

    return res.data?.message || "Reset code sent.";
  } catch (err) {
    const errMsg =
      err.response?.data?.error || "Failed to send reset password code.";
    throw new Error(errMsg);
  }
};

// ----------------------------
// CONFIRM PASSWORD RESET
// ----------------------------
export const confirmPasswordReset = async (email, code, newPassword) => {
  try {
    const res = await axios.post(`${API_URL}/api/cognito/auth/confirm-reset-password`, {
      email,
      code,
      newPassword,
    });

    return res.data?.message || "Password reset successful.";
  } catch (err) {
    const errMsg =
      err.response?.data?.error || "Failed to reset password.";
    throw new Error(errMsg);
  }
};

// ----------------------------
// ENABLE USER (Admin only)
// ----------------------------
export const enableUser = async (email) => {
  try {
    const accessToken = localStorage.getItem("accessToken");
    const res = await axios.post(
      `${API_URL}/api/cognito/auth/${email}/enable`,
      null,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
        withCredentials: true,
      }
    );

    return res.data;
  } catch (err) {
    const errMsg =
      err.response?.data?.error || "Failed to enable user.";
    throw new Error(errMsg);
  }
};

// ----------------------------
// DISABLE USER (Admin only)
// ----------------------------
export const disableUser = async (email) => {
  try {
    const accessToken = localStorage.getItem("accessToken");
    const res = await axios.post(
      `${API_URL}/api/cognito/auth/${email}/disable`,
      null,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
        withCredentials: true,
      }
    );

    return res.data;
  } catch (err) {
    const errMsg =
      err.response?.data?.error || "Failed to disable user.";
    throw new Error(errMsg);
  }
};
