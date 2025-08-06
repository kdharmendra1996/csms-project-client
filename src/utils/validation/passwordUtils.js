// src/utils/validation/passwordUtils.js

export const isNumber = (value) => /[0-9]/.test(value);
export const isLowercaseChar = (value) => /[a-z]/.test(value);
export const isUppercaseChar = (value) => /[A-Z]/.test(value);
export const isSpecialChar = (value) => /[!#@$%^&*)(+=._-]/.test(value);
export const minLength = (value) => value.length >= 8;

export const strengthIndicator = (value) => {
  let strength = 0;
  if (minLength(value)) strength++;
  if (isNumber(value)) strength++;
  if (isLowercaseChar(value)) strength++;
  if (isUppercaseChar(value)) strength++;
  if (isSpecialChar(value)) strength++;
  return strength;
};

export const strengthColor = (strength) => {
  if (strength <= 1) return { label: "Very Weak", color: "bg-red-500" };
  if (strength === 2) return { label: "Weak", color: "bg-orange-400" };
  if (strength === 3) return { label: "Moderate", color: "bg-yellow-400" };
  if (strength === 4) return { label: "Good", color: "bg-green-400" };
  if (strength === 5) return { label: "Strong", color: "bg-green-600" };
};
