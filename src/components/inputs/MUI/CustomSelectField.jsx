import React from 'react';
import { FormControl, InputLabel, MenuItem, Select } from '@mui/material';
import { RiArrowDropDownFill } from 'react-icons/ri';

const CustomSelectField = ({
  label,
  name,
  value,
  onChange,
  required = false,
  options = [],
  error = '',
}) => {
  return (
    <FormControl
      fullWidth
      required={required}
      variant="standard"
      error={!!error}
      sx={{
        '& .MuiInputBase-root': {
          fontSize: '12px',
          color: 'gray',
        },
        '& .MuiInputLabel-root': {
          fontSize: '12px',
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
          borderBottomColor: 'green',
        },
      }}
    >
      <InputLabel id={`${name}-label`}>{label}</InputLabel>
      <Select
        labelId={`${name}-label`}
        id={`${name}-select`}
        name={name}
        value={value}
        onChange={onChange}
        displayEmpty
      >
        {/* <MenuItem value="" disabled>
          {`Select ${label}`}
        </MenuItem> */}
        {options.map((option) => (
          <MenuItem key={option.orgId} value={option.orgId}>
            {option.orgName}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
};

export default CustomSelectField;

