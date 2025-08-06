import React from 'react';
import TextField from '@mui/material/TextField';

const FloatInput = ({
  label,
  name,
  value,
  onChange,
  variant = 'outlined',
  type = 'text',
  error = false,
  helperText = '',
  fontSize = '10px',
  sx = {},
  ...props
}) => {
  return (
    <TextField
      label={label}
      name={name}
      value={value}
      onChange={onChange}
      variant={variant}
      type={type}
      error={error}
      helperText={helperText}
      fullWidth
      sx={{
        ...sx,
        '& .MuiInputBase-input': {
          color: 'gray',
          fontSize,
        },
        '& .MuiInputLabel-root': {
          color: 'gray',
          fontSize,
        },
        '& .MuiInputLabel-root.Mui-focused': {
          color: 'green',
        },
        '& .MuiOutlinedInput-root': {
          fontSize,
          '& fieldset': { borderColor: 'gray' },
          '&:hover fieldset': { borderColor: 'lightgreen' },
          '&.Mui-focused fieldset': { borderColor: 'green' },
        },
        '& .MuiFilledInput-root': {
          fontSize,
          backgroundColor: '#2a2a2a',
          '&:hover': { backgroundColor: '#333' },
          '&:before': { borderBottomColor: 'gray' },
          '&:after': { borderBottomColor: 'green' },
        },
        '& .MuiInput-underline:before': {
          borderBottomColor: 'gray',
        },
        '& .MuiInput-underline:after': {
          borderBottomColor: 'green',
        },
      }}
      {...props}
    />
  );
};

export default FloatInput;
