import React from 'react';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';

const FloatInput = ({
  label,
  name,
  id,
  value,
  onChange,
  type = 'text',
  Icon = null,
  disabled = false,
  error = false,
  errorMessage = '',
  maxLength = null,
  fontSize = '11px',
  variant = 'standard', // or 'outlined', 'filled'
  sx = {},
  ...props
}) => {
  return (
    <TextField
      label={label}
      name={name || id}
      id={id}
      value={value}
      onChange={onChange}
      type={type}
      variant={variant}
      error={error}
      helperText={error && errorMessage ? errorMessage : ''}
      disabled={disabled}
      inputProps={{
        maxLength: maxLength || undefined,
        style: { fontSize }
      }}
      InputLabelProps={{
        style: { fontSize }
      }}
      InputProps={{
        startAdornment: Icon ? (
          <InputAdornment position="start">
            <Icon style={{ fontSize: '14px' }} />
          </InputAdornment>
        ) : null,
        style: { fontSize }
      }}
      fullWidth
      sx={{
        ...sx,
        '& .MuiInputBase-input': {
          color: 'gray',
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
          '&.Mui-focused fieldset': {
            borderColor: error ? 'red' : 'green',
          },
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

export default FloatInput;
