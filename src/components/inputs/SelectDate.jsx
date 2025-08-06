

  // Floating Date Component
  export const floatingDate = (label, id, defaultValue) => (
    <div className="relative z-0 w-full group">
      <input
        type="date"
        name={id}
        id={id}
        defaultValue={defaultValue}
        className="block py-2.5 px-0 w-full text-xs bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 focus:outline-none focus:ring-0 focus:border-green-600 peer"
        placeholder=" "
        required
      />
      <label
        htmlFor={id}
        className="absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:text-green-600 dark:peer-focus:text-blue-500 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:scale-75 peer-focus:-translate-y-6"
      >
        {label}
      </label>
    </div>
  );

  import { RiCalendar2Fill } from "react-icons/ri";

// export const floatingDates = (label, name, value, onChange, required = false) => {
//   return (
//     <div className="relative w-full z-0 group">
     
//         <input
//           type="date"
//           name={name}
//           value={value}
//           onChange={onChange}
//           required={required}
//           placeholder=" "
//           className="block py-2.5 px-0 w-full text-xs bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-green-600 peer dark:text-white dark:border-gray-600"
//         />
       
      
//       <label
//         className="absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] 
//         peer-focus:text-green-600 dark:peer-focus:text-blue-500 
//         peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 
//         peer-focus:scale-75 peer-focus:-translate-y-6"
//       >
//         {label}
//       </label>
//     </div>
//   );
// };

import React from 'react';
import TextField from '@mui/material/TextField';

const FloatingDateInput = ({
  label,
  name,
  value,
  onChange,
  required = false,
  disabled = false,
  error = false,
  errorMessage = '',
  fontSize = '11px',
  variant = 'standard', // 'outlined' or 'filled' also supported
  sx = {},
  ...props
}) => {
  return (
    <TextField
      type="date"
      label={label}
      name={name}
      value={value}
      onChange={onChange}
      required={required}
      disabled={disabled}
      variant={variant}
      error={error}
      helperText={error && errorMessage ? errorMessage : ''}
      InputLabelProps={{
        shrink: true, // important for type="date" to keep label floated
        style: { fontSize }
      }}
      inputProps={{
        style: { fontSize }
      }}
      fullWidth
      sx={{
        ...sx,
        '& .MuiInputBase-root': {
          color: disabled ? '#aaa' : 'gray',
          fontSize,
        },
        '& .MuiInputLabel-root': {
          color: 'gray',
        },
        '& .MuiInputLabel-root.Mui-focused': {
          color: 'green',
        },
        '& .MuiInput-underline:before': {
          borderBottomColor: 'gray',
        },
        '& .MuiInput-underline:hover:before': {
          borderBottomColor: 'lightgreen',
        },
        '& .MuiInput-underline:after': {
          borderBottomColor: error ? 'red' : 'green',
        },
        '& .MuiOutlinedInput-root': {
          '& fieldset': { borderColor: 'gray' },
          '&:hover fieldset': { borderColor: 'lightgreen' },
          '&.Mui-focused fieldset': { borderColor: error ? 'red' : 'green' },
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

export default FloatingDateInput;
