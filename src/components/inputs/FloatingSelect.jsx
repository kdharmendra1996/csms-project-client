import React from 'react';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';

const FloatingSelect = ({
  label,
  name,
  value,
  onChange,
  options = [],
  variant = 'standard', // 'filled' or 'outlined'
  sx = {minWidth: 160 },
  fontSize = '12px',
  ...props
}) => {
  return (
    <FormControl
      variant={variant}
      sx={{
        ...sx,
        '& .MuiInputBase-root': {
          color: 'gray', // text color
          fontSize,
        },
        '& .MuiInputLabel-root': {
          color: 'gray',
          fontSize,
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
        '& .MuiOutlinedInput-notchedOutline': {
          borderColor: 'white',
        },
        '& .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline': {
          borderColor: 'lightgreen',
        },
        '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': {
          borderColor: 'green',
        },
        '& .MuiFilledInput-underline:before': {
          borderBottomColor: 'white',
        },
        '& .MuiFilledInput-underline:hover:before': {
          borderBottomColor: 'lightgreen',
        },
        '& .MuiFilledInput-underline:after': {
          borderBottomColor: 'green',
        },
      }}
      fullWidth
    >
      <InputLabel id={`${name}-label`}>{label}</InputLabel>
      <Select
        labelId={`${name}-label`}
        id={`${name}-select`}
        name={name}
        value={value ?? ''}
        onChange={onChange}
        label={variant !== 'standard' ? label : undefined}
        sx={{ fontSize }}
        {...props}
      >
        <MenuItem value="">
          <em style={{ fontSize }}>None</em>
        </MenuItem>
        {options.map((opt, index) => (
          <MenuItem
            key={opt.value || index}
            value={opt.value}
            disabled={opt.disabled}
            sx={{ fontSize }}
          >
            {opt.label || opt.value}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
};

export default FloatingSelect;
