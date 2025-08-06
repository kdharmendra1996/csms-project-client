import React from 'react';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';


import Input from '@mui/material/Input';


import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import { MdAccountCircle, MdOutlineAccountCircle } from 'react-icons/md';

export const InputTable1 = ({
  label,
  name,
  value,
  onChange,
  variant = 'standard',
  sx = { m: 0, minWidth: 160 },
  fontSize = '12px',
  type = 'text',
  error = false,
  helperText = '',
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
        input: {
          color: 'gray',
          fontSize: fontSize,
        },
        label: {
          color: 'gray',
          fontSize: fontSize,
        },
        '& label.Mui-focused': {
          color: 'green',
        },
        '& .MuiInputBase-root': {
          color: 'gray',
          fontSize: fontSize,
        },
        '& .MuiOutlinedInput-root': {
          '& fieldset': { borderColor: 'gray' },
          '&:hover fieldset': { borderColor: 'lightgreen' },
          '&.Mui-focused fieldset': { borderColor: 'green' },
        },
        '& .MuiFilledInput-root': {
          backgroundColor: '#2a2a2a',
          '&:hover': { backgroundColor: '#333' },
        },
        '& .MuiInput-underline:before': { borderBottomColor: 'gray' },
        '& .MuiInput-underline:after': { borderBottomColor: 'green' },
      }}
      {...props}
    />
  );
};

export const InputTableIconInner = ({
  icon: Icon = MdAccountCircle,
  label,
  name,
  value,
  onChange,
  type = 'text',
}) => {
  return (
    <Box>
      <TextField
        id={name}
        label={label}
        name={name}
        value={value}
        onChange={onChange}
        type={type}
        
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">
               <Icon style={{ color: 'rgba(0, 0, 0, 0.54)' }} />
              </InputAdornment>
            ),
          },
        }}
        variant="standard"
      />
       <Box sx={{ display: 'flex', alignItems: 'flex-end' }}>
        <Icon style={{ color: 'rgba(0, 0, 0, 0.54)' }} />
        <TextField id="input-with-sx" label="With sx" variant="standard" />
      </Box>
    </Box>
  );
};

export const InputTableIcon = ({
  icon: Icon = MdAccountCircle,
  label,
  name,
  value,
  onChange,
  type = 'text',
}) => {
  return (
    <FormControl variant="standard">
      <InputLabel htmlFor={name}>{label}</InputLabel>
      <Input
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        type={type}
        startAdornment={
          <InputAdornment position="start">
            <Icon />
          </InputAdornment>
        }
      />
    </FormControl>
  );
};



export const SelcetTable = ({
  name,
  value,
  label,
  onChange,
  options = [],
  disabled = false,
  size = "small",
  fullWidth = true,
  sx = { minWidth: 100 },
  fontSize = "13px",
}) => {
  return (
    <FormControl
      variant="standard"
      fullWidth={fullWidth}
      disabled={disabled}
      sx={{ ...sx }}
    >
       <InputLabel htmlFor={name}>{label}</InputLabel>
      <Select
        name={name}
        value={value}
        onChange={onChange}
        size={size}
        displayEmpty
        sx={{ fontSize, height: "40px" }}
      >
        <MenuItem value="">
          <em>None</em>
        </MenuItem>
        {options.map((opt, idx) => (
          <MenuItem key={idx} value={opt.value}>
            {opt.label}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
};


export const SelcetTable1 = ({
  name,
  value,
  label,
  onChange,
  options = [],
  disabled = false,
  sx = { m: 1, minWidth: 120 },
  fontSize = '12px',
  fullWidth = true,
}) => {
  return (
    <FormControl variant="standard" sx={sx} fullWidth={fullWidth}>
       <InputLabel htmlFor={name}>{label}</InputLabel>
      <Select
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        disabled={disabled}
        displayEmpty
        size="small"
        sx={{ fontSize }}
      >
        <MenuItem value="">
          <em>None</em>
        </MenuItem>
        {options.map((opt, index) => (
          <MenuItem key={index} value={opt.value}>
            {opt.label}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
};


export const IconTextField = ({ 
  label = '',
  icon: Icon = MdOutlineWatchLater,
  name,
  value,
  onChange,
  disabled = false,
  size = 'medium',
  fullWidth = false,
  variant = 'standard',
  ...props
}) => {
  return (
    <TextField
      name={name}
      label={label}
      value={value}
      onChange={onChange}
      disabled={disabled}
      size={size}
      fullWidth={fullWidth}
      variant={variant}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <Icon 
              style={{ 
                color: disabled ? 'rgba(0, 0, 0, 0.38)' : 'rgba(0, 0, 0, 0.54)',
                fontSize: size === 'small' ? '1rem' : '1.25rem'
              }} 
            />
          </InputAdornment>
        ),
      }}
      sx={{
        '& .MuiInputBase-root': {
          paddingLeft: size === 'small' ? '6px' : '8px',
        },
        ...props.sx
      }}
      {...props}
    />
  );
};
