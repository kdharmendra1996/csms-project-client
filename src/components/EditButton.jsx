// import { MdOutlineEdit } from "react-icons/md";

// const colorMap = {
//   success: "bg-green-500 hover:bg-green-600 focus:ring-green-300",
//   warning: "bg-yellow-500 hover:bg-yellow-600 focus:ring-yellow-300",
//   error: "bg-red-500 hover:bg-red-600 focus:ring-red-300",
//   default: "bg-gray-500 hover:bg-gray-600 focus:ring-gray-300",
// };

// const EditButton = ({
//   children = "Edit",
//   onClick,
//   type = "button",
//   color = "default",
//   className = "",
//   icon: Icon = MdOutlineEdit,
//   iconPosition = "left",
//   size = 20,
// }) => {
//   const styles = `inline-flex items-center gap-2 px-4 py-2 rounded-full
//     text-sm font-medium text-white transition-all duration-200
//     shadow focus:outline-none focus:ring-2 focus:ring-offset-2 ${colorMap[color]} ${className}`;

//   return (
//     <button type={type} onClick={onClick} className={styles}>
//       {iconPosition === "left" && <Icon size={size} />}
//       {children}
//       {iconPosition === "right" && <Icon size={size} />}
//     </button>
//   );
// };

// export default EditButton;

import React from 'react';
import { Button } from '@mui/material';
import { MdOutlineEdit } from 'react-icons/md';

const colorMap = {
  success: '#0ab418',
  warning: 'warning.main',
  error: 'error.main',
  default: 'grey.500',
};

const hoverMap = {
  success: '#089e14',
  warning: 'warning.dark',
  error: 'error.dark',
  default: 'grey.700',
};

const EditButton = ({
  children = 'Edit',
  onClick,
  type = 'button',
  color = 'default',
  className = '',
  icon: Icon = MdOutlineEdit,
  iconPosition = 'left',
  size = 20,
}) => {
  return (
    <Button
      type={type}
      onClick={onClick}
      variant="contained"
      startIcon={iconPosition === 'left' ? <Icon size={size} /> : null}
      endIcon={iconPosition === 'right' ? <Icon size={size} /> : null}
      sx={{
        backgroundColor: colorMap[color],
        color: 'white',
        fontSize: '0.875rem',
        fontWeight: 500,
        borderRadius: 9999,
        textTransform: 'none',
        px: 2,
        py: 1,
        boxShadow: 2,
        '&:hover': {
          backgroundColor: hoverMap[color],
        },
      }}
      className={className}
    >
      {children}
    </Button>
  );
};

export default EditButton;
