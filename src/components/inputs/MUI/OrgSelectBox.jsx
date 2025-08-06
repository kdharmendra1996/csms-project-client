import React from 'react';
import {
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  FormHelperText,
} from '@mui/material';

const OrgSelectBox = ({
  label = 'Select Organization',
  name,
  value,
  organizations = [],
  orgType = '',
  onChange,
  required = false,
  error = false,
  errorMessage = '',
  fontSize = '11px',
  variant = 'standard', // 'standard' | 'outlined' | 'filled'
  disabled = false,
  sx = {},
  ...props
}) => {
  const filteredOptions =
    organizations
      ?.filter((org) => org.orgType?.toUpperCase() === orgType?.toUpperCase())
      ?.map((org) => ({
        label: org.orgName || org.organisation,
        value: org.orgId,
      })) || [];

  return (
    <FormControl
      fullWidth
      required={required}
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
        {filteredOptions.map((option) => (
          <MenuItem key={option.value} value={option.value} sx={{ fontSize }}>
            {option.label}
          </MenuItem>
        ))}
      </Select>
      {error && errorMessage && <FormHelperText>{errorMessage}</FormHelperText>}
    </FormControl>
  );
};

export default OrgSelectBox;
