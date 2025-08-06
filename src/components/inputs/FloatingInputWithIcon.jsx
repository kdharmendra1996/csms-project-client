// import React from 'react';
// import { IconContext } from 'react-icons';

// const FloatingInputWithIcon = ({
//   icon: Icon,
//   label,
//   name,
//   id,
//   value,
//   onChange,
//   type = "text",
//   required = false,
//   error = "",
// }) => {
//   const hasError = !!error;

//   return (
//     <div className="relative w-full my-6 group">
//       {/* Icon */}
//       <IconContext.Provider
//         value={{
//           className: `absolute left-3 top-1/2 t-1 -translate-y-1/2 text-lg transition-colors ${
//             hasError ? 'text-red-500' : 'text-green-500 group-focus-within:text-green-600'
//           }`,
//         }}
//       >
//         <Icon />
//       </IconContext.Provider>

//       {/* Input Field */}
//       <input
//         type={type}
//         id={id}
//         name={name}
//         value={value}
//         onChange={onChange}
//         required={required}
//         placeholder=" " // Keep single space to support peer
//         className={`pl-10 pt-5 pb-1.5 w-full bg-transparent text-sm text-gray-900 border-0 border-b-2 appearance-none focus:outline-none focus:ring-0 peer transition-all duration-200 ${
//           hasError ? 'border-red-500 focus:border-red-500' : 'border-gray-300 focus:border-green-600'
//         }`}
//       />

//       {/* Floating Label */}
//       <label
//         htmlFor={name}
//         className={`absolute left-10 text-xs text-gray-500 transition-all duration-200
//           top-2
//           peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-400
//           peer-focus:top-2 peer-focus:text-xs ${
//             hasError ? 'text-red-500 peer-focus:text-red-500' : 'peer-focus:text-green-600'
//           }`}
//       >
//         {label}
//       </label>

//       {/* Error Message */}
//       {hasError && (
//         <p className="text-red-500 text-xs mt-1 ml-10">{error}</p>
//       )}
//     </div>
//   );
// };

// export default FloatingInputWithIcon;

import React from 'react';
import { TextField, InputAdornment, Box } from '@mui/material';

const FloatingInputWithIcon = ({
  icon: Icon,
  label,
  name,
  id,
  value,
  onChange,
  type = "text",
  required = false,
  error = "",
}) => {
  const hasError = Boolean(error);

  return (
    <Box sx={{ my: 2,fontSize:"12px" }}>
      <TextField
        id={id || name}
        name={name}
        label={label}
        type={type}
        required={required}
        value={value}
        onChange={onChange}
        error={hasError}
        helperText={hasError ? error : ""}
        variant="standard"
        fullWidth
        InputProps={{
          startAdornment: Icon && (
            <InputAdornment position="start">
              <Icon
                style={{
                  color: hasError ? "#f44336" : "#4caf50", // red or green
                }}
              />
            </InputAdornment>
          ),
        }}
        InputLabelProps={{
          shrink: true, // always float label
        }}
      />
    </Box>
  );
};

export default FloatingInputWithIcon;
