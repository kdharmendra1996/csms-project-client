// import React from "react";

// const UpdateFloatingDateBox = ({
//   label,
//   name,
//   value,
//   onChange,
//   disabled = false,
// }) => {
//   const handleInputChange = (e) => {
//     onChange(name, e.target.value);
//   };

//   return (
//     <div className="relative w-full">
//       <input
//         type="date"
//         name={name}
//         id={name}
//         value={value ? value.substring(0, 10) : ""}
//         onChange={handleInputChange}
//         disabled={disabled}
//         className={`peer w-full border border-gray-300 px-3 pt-5 pb-2 rounded-md text-sm placeholder-transparent focus:outline-none focus:border-green-500 disabled:cursor-not-allowed disabled:bg-gray-100`}
//         placeholder=" "
//       />
//       <label
//         htmlFor={name}
//         className="absolute left-3 top-1 text-gray-500 text-xs transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-400 peer-focus:top-1 peer-focus:text-xs peer-focus:text-green-500"
//       >
//         {label}
//       </label>
//     </div>
//   );
// };

// export default UpdateFloatingDateBox;

import React from 'react';
import {
  FormControl,
  InputLabel,
  TextField,
  FormHelperText,
} from '@mui/material';

const UpdateFloatingDateBox = ({
  label,
  name,
  value,
  onChange,
  disabled = false,
  error = false,
  helperText = '',
  sx = {},
}) => {
  return (
    <FormControl
      fullWidth
      variant="standard"
      error={error}
      disabled={disabled}
      sx={{
        ...sx,
        '& .MuiInputBase-root': {
          fontSize: '13px',
          color: disabled ? '#aaa' : 'gray',
        },
        '& .MuiInputLabel-root': {
          fontSize: '13px',
          color: error ? 'red' : 'gray',
        },
        '& .MuiInputLabel-root.Mui-focused': {
          color: error ? 'red' : 'green',
        },
        '& .MuiInput-underline:before': {
          borderBottomColor: error ? 'red' : 'gray',
        },
        '& .MuiInput-underline:after': {
          borderBottomColor: error ? 'red' : 'green',
        },
        '& .MuiFormHelperText-root': {
          fontSize: '10px',
          marginTop: '4px',
        },
      }}
    >
      <TextField
        label={label}
        type="date"
        name={name}
        id={name}
        value={value ? value.substring(0, 10) : ''}
        onChange={(e) => onChange({ target: { name, value: e.target.value } })}
        InputLabelProps={{ shrink: true }}
        fullWidth
        variant="standard"
      />
      {error && helperText && <FormHelperText>{helperText}</FormHelperText>}
    </FormControl>
  );
};

export default UpdateFloatingDateBox;
