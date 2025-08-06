import { jwtDecode } from "jwt-decode"; // ✅ Correct way in Vite / ESM



const USER_DATA_KEY = 'data';

export const isLoggedIn = () => {
  return !!localStorage.getItem(USER_DATA_KEY);
};

export const doLogin = (data, next) => {
  const tokens = data.AuthenticationResult || data;
  const userInfo = data.user || {}; // optional user details

  const loginData = {
    accessToken: tokens.AccessToken || tokens.accessToken || null,
    idToken: tokens.IdToken || tokens.idToken || null,
    refreshToken: tokens.RefreshToken || tokens.refreshToken || null,
    user: userInfo,
  };

  localStorage.setItem(USER_DATA_KEY, JSON.stringify(loginData));

  if (typeof next === 'function') next();
};

export const doLogout = (next) => {
  localStorage.removeItem(USER_DATA_KEY);
  localStorage.removeItem('idToken');
  localStorage.removeItem('accessToken');
  localStorage.removeItem('refreshToken');
  localStorage.removeItem('user');

  if (typeof next === 'function') next();
};

export const getCurrentUserDetail = () => {
  if (isLoggedIn()) {
    const data = JSON.parse(localStorage.getItem(USER_DATA_KEY));
    return data?.user || data; // fallback to whole object
  }
  return undefined;
};

export const getUserRoles = () => {
  if (!isLoggedIn()) return [];

  const data = JSON.parse(localStorage.getItem(USER_DATA_KEY));

  const roles =
    data?.roles ||
    data?.user?.roles ||
    (data?.user?.roleName ? [data.user.roleName] : []);

  return Array.isArray(roles) ? roles : [];
};

export const hasRole = (roleName) => {
  return getUserRoles().includes(roleName);
};

export const getToken = () => {
  if (isLoggedIn()) {
    const data = JSON.parse(localStorage.getItem(USER_DATA_KEY));
    return data?.accessToken || data?.AccessToken || null;
  }
  return null;
};

export const getRefreshToken = () => {
  if (isLoggedIn()) {
    const data = JSON.parse(localStorage.getItem(USER_DATA_KEY));
    return data?.refreshToken || data?.RefreshToken || null;
  }
  return null;
};



export const isTokenExpired = (token) => {
  if (!token) return true;
  try {
    const decoded = jwtDecode(token);
    return decoded.exp * 1000 < Date.now(); // `exp` is in seconds
  } catch {
    return true;
  }
};
