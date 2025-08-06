

import React from 'react';
import {
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  FormHelperText,
} from '@mui/material';

const UpdateFloatingSelectBox = ({
  label,
  name,
  value,
  options = [],
  onChange,
  disabled = false,
  error = false,
  helperText = '',
  fontSize = '12px',
  variant = 'standard', // can also be 'outlined' or 'filled'
  sx = {},
}) => {
  return (
    <FormControl
      fullWidth
      variant={variant}
      disabled={disabled}
      error={error}
      sx={{
        ...sx,
        '& .MuiInputBase-root': {
          fontSize,
          color: disabled ? '#aaa' : 'gray',
        },
        '& .MuiInputLabel-root': {
          fontSize,
          color: error ? 'red' : 'gray',
        },
        '& .MuiInputLabel-root.Mui-focused': {
          color: error ? 'red' : 'green',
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
    >
      <InputLabel id={`${name}-label`}>{label}</InputLabel>
     <Select
  labelId={`${name}-label`}
  id={name}
  name={name}
  value={value}
  onChange={onChange}
  label={variant !== 'standard' ? label : undefined}
  displayEmpty
>
  {/* <MenuItem value="" sx={{ fontSize }}>
    <em>Select {label}</em>
  </MenuItem> */}

  {options.map((option, index) =>
    typeof option === 'string' ? (
      <MenuItem sx={{fontSize:'11px'}} key={index} value={option}>
        {option}
      </MenuItem>
    ) : (
      <MenuItem key={option.value || index} value={option.value} sx={{ fontSize }}>
        {/* {option.label} */}
      </MenuItem>
    )
  )}
</Select>

      {error && helperText && <FormHelperText>{helperText}</FormHelperText>}
    </FormControl>
  );
};

export default UpdateFloatingSelectBox;
