import React from 'react';
import {
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  FormHelperText,
  Box,
   Chip,
} from '@mui/material';

const FloatingSelect = ({
  label,
  name,
  value,
  options = [],
  onChange,
  disabled = false,
  error = false,
  errorMessage = '',
  fontSize = '11px',
  variant = 'standard', // 'outlined', 'filled', or 'standard'
  sx = {},
  ...props
}) => {
  return (
    <FormControl
      fullWidth
      variant={variant}
      error={error}
      disabled={disabled}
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
        {...props}
      >
        {/* <MenuItem value="" disabled>
          Select {label}
        </MenuItem> */}
        {options.map((option, idx) =>
          typeof option === 'string' ? (
            <MenuItem key={option} value={option} sx={{ fontSize }}>
              {option}
            </MenuItem>
          ) : (
            <MenuItem
              key={option.value || idx}
              value={option.value}
              sx={{ fontSize }}
            >
               {option.label?.toUpperCase()}
            </MenuItem>
          )
        )}
      </Select>
      {error && errorMessage && <FormHelperText>{errorMessage}</FormHelperText>}
    </FormControl>
  );
};

export default FloatingSelect;



export const FloatingMultiSelect = ({
  label,
  name,
  value = [],
  options = [],
  onChange,
  disabled = false,
  error = false,
  errorMessage = '',
  fontSize = '11px',
  variant = 'standard',
  sx = {},
  ...props
}) => {
  const isMulti = true;

  return (
    <FormControl
      fullWidth
      variant={variant}
      error={error}
      disabled={disabled}
      sx={{
        ...sx,
        '& .MuiInputBase-root': {
          fontSize,
          color: disabled ? '#aaa' : 'gray',
          flexWrap: 'wrap',
        },
        '& .MuiInputLabel-root': {
          fontSize,
          color: error ? 'red' : 'gray',
        },
        '& .MuiInputLabel-root.Mui-focused': {
          color: error ? 'red' : 'green',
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
        multiple={isMulti}
        value={value}
        onChange={onChange}
        label={label}
        renderValue={(selected) => (
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
            {selected.map((val) => (
              <Chip key={val} label={val} size="small" />
            ))}
          </Box>
        )}
        {...props}
      >
        {options.map((option, idx) =>
          typeof option === 'string' ? (
            <MenuItem key={option} value={option} sx={{ fontSize }}>
              {option}
            </MenuItem>
          ) : (
            <MenuItem key={option.value || idx} value={option.value} sx={{ fontSize }}>
              {option.label}
            </MenuItem>
          )
        )}
      </Select>
      {error && errorMessage && <FormHelperText>{errorMessage}</FormHelperText>}
    </FormControl>
  );
};





export const FloatingCSelect = ({
  label,
  name,
  value,
  options = [],
  onChange,
  disabled = false,
  error = false,
  errorMessage = '',
  fontSize = '14px',
  variant = 'standard',
  sx = {},
  ...props
}) => {
  const primaryColor = '#0ab418';
  const lightGray = '#e0e0e0';

  const labelId = `${name}-label`;

  return (
    <FormControl
      fullWidth
      variant={variant}
      error={error}
      disabled={disabled}
      sx={{
        width: '400px',
        ...sx,
        backgroundColor: disabled ? '#f9f9f9' : 'white',
        '& .MuiInputBase-root': {
          fontSize,
          color: disabled ? '#aaa' : '#333',
        },
        '& .MuiInputLabel-root': {
          fontSize,
          color: error ? 'red' : '#555',
        },
        '& .MuiInputLabel-root.Mui-focused': {
          color: error ? 'red' : primaryColor,
        },
        '& .MuiInput-underline:before': {
          borderBottomColor: error ? 'red' : lightGray,
          borderBottomWidth: '1px',
        },
        '& .MuiInput-underline:hover:before': {
          borderBottomColor: error ? 'red' : primaryColor,
          borderBottomWidth: '1.5px',
        },
        '& .MuiInput-underline:after': {
          borderBottomColor: error ? 'red' : primaryColor,
          borderBottomWidth: '2px',
        },
        '& .MuiFormHelperText-root': {
          fontSize: '11px',
          marginTop: '4px',
          color: error ? 'red' : '#666',
        },
      }}
    >
      {/* ✅ Enable the label */}
      <InputLabel id={labelId}>{label}</InputLabel>

      <Select
        labelId={labelId}
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        label={label}
        displayEmpty
        {...props}
        sx={{
          '& .MuiMenuItem-root:hover': {
            color: primaryColor,
          },
        }}
      >
        {/* <MenuItem value="" disabled>
          Select {label}
        </MenuItem> */}
        {options.map((option, idx) =>
          typeof option === 'string' ? (
            <MenuItem key={option} value={option} sx={{ fontSize }}>
              {option}
            </MenuItem>
          ) : (
            <MenuItem
              key={option.value || idx}
              value={option.value}
              sx={{ fontSize, textTransform: 'capitalize' }}
            >
              {option.label}
            </MenuItem>
          )
        )}
      </Select>

      {error && errorMessage && (
        <FormHelperText>{errorMessage}</FormHelperText>
      )}
    </FormControl>
  );
};



