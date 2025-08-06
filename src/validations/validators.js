// validators.js
export const validateEmail = (email) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

export const validatePhoneNumber = (phone) =>
  /^\d{10}$/.test(phone);

export const validatePassword = (password) =>
  password.length >= 6;
