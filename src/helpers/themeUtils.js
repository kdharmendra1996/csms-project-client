// helpers/themeUtils.js
export const getStatusColorClass = (color, prefix = "text") => {
  const allowed = ["green", "red", "yellow", "blue", "gray"];
  return allowed.includes(color)
    ? `${prefix}-${color}-500`
    : `${prefix}-gray-500`;
};
