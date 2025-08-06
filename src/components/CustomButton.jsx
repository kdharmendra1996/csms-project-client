// // components/CustomButton.jsx
// import React from "react";

// const colorMap = {
//   success: "bg-green-500 hover:bg-green-600 text-white",
//   warning: "bg-yellow-500 hover:bg-yellow-600 text-white",
//   error: "bg-red-500 hover:bg-red-600 text-white",
//   default: "bg-gray-500 hover:bg-gray-600 text-white",
// };

// const CustomButton = ({ children, onClick, type = "button", color = "default", className = "" }) => {
//   return (
//     <button
//       type={type}
//       onClick={onClick}
//       className={`px-4 py-2 text-sm font-medium rounded-full shadow ${colorMap[color]} ${className}`}
//     >
//     {children}
//     </button>
//   );
// };


// export default CustomButton;


import React from "react";
import { Button } from "@mui/material";

const colorMap = {
  success: {
    bg: '#0ab418',
    hover: '#089e14',
  },
  warning: {
    bg: 'warning.main',
    hover: 'warning.dark',
  },
  error: {
    bg: 'error.main',
    hover: 'error.dark',
  },
  default: {
    bg: 'grey.500',
    hover: 'grey.700',
  },
};

const CustomButton = ({
  children,
  onClick,
  type = "button",
  color = "default",
  className = "",
  disabled = false,
}) => {
  const current = colorMap[color] || colorMap.default;

  return (
    <Button
      type={type}
      onClick={onClick}
      disabled={disabled}
      variant="contained"
      disableElevation
      sx={{
        backgroundColor: current.bg,
        color: "#fff",
        fontSize: "0.875rem",
        fontWeight: 500,
        textTransform: "none",
        borderRadius: "9999px", // full rounded
        px: 2,
        py: 1,
        boxShadow: 2,
        "&:hover": {
          backgroundColor: current.hover,
        },
      }}
      className={className}
    >
      {children}
    </Button>
  );
};

export default CustomButton;
