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
