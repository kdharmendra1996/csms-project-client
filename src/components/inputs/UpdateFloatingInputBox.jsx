// import React from "react";

// const UpdateFloatingInputBox = ({ label, name, value, onChange, disabled }) => {
//   return (
//     <div className="relative z-0 w-full group">
//       <input
//         type="text"
//         id={name}
//         name={name}
//         value={value}
//         onChange={onChange}
//         disabled={disabled}
//         className={`block py-2.5 px-0 w-full text-xs bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 focus:outline-none focus:ring-0 focus:border-green-600 peer
//           ${disabled ? "cursor-not-allowed" : ""} 
//          `}
//         placeholder=" "
//       />
//       <label
//         htmlFor={name}
//         className="peer-focus:font-medium absolute flex items-center gap-1 text-[14px] duration-300 transform 
//         -translate-y-6 scale-75 top-3 -z-10 origin-[0] text-gray-500
//         peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 
//         peer-focus:scale-75 peer-focus:-translate-y-6 "
//       >
//         {label}
//       </label>
//     </div>
//   );
// };

// export default UpdateFloatingInputBox;
import React from 'react';
import TextField from '@mui/material/TextField';

const UpdateFloatingInputBox = ({
  label,
  name,
  value,
  onChange,
  disabled = false,
  error = false,
  helperText = '',
  type = 'text',
  fontSize = '12px',
  variant = 'standard', // 'outlined', 'filled', or 'standard'
  sx = {},
  ...props
}) => {
  return (
    <TextField
      label={label}
      name={name}
      value={value}
      onChange={onChange}
      disabled={disabled}
      type={type}
      error={error}
      helperText={error && helperText ? helperText : ''}
      variant={variant}
      fullWidth
      InputLabelProps={{
        shrink: true, // ✅ Fix: Always float the label when value exists
        sx: {
          fontSize,
          color: error ? 'red' : 'gray',
          '&.Mui-focused': {
            color: error ? 'red' : 'green',
          },
        },
      }}
      sx={{
        ...sx,
        '& .MuiInputBase-root': {
          fontSize,
          color: disabled ? '#aaa' : 'gray',
        },
        '& .MuiInput-underline:before': {
          borderBottomColor: error ? 'red' : 'gray',
        },
        '& .MuiInput-underline:hover:before': {
          borderBottomColor: error ? 'red' : 'lightgreen',
        },
        '& .MuiInput-underline:after': {
          borderBottomColor: error ? 'red' : 'green',
        },
        '& .MuiOutlinedInput-notchedOutline': {
          borderColor: error ? 'red' : 'gray',
        },
        '& .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline': {
          borderColor: error ? 'red' : 'lightgreen',
        },
        '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': {
          borderColor: error ? 'red' : 'green',
        },
        '& .MuiFormHelperText-root': {
          fontSize: '10px',
          marginTop: '4px',
        },
      }}
      {...props}
    />
  );
};

export default UpdateFloatingInputBox;
