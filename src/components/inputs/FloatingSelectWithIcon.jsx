
import React, { useContext } from 'react';
import {
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText,
  Box,
  OutlinedInput,
} from '@mui/material';
import { DarkModeContext } from '../../theme/DarkModeContext';

const FloatingSelectWithIcon = ({
  icon: Icon,
  label,
  name,
  value,
  onChange,
  options = [],
  required = false,
  error = '',
}) => {
  const hasError = Boolean(error);
  const iconColor = hasError ? 'error.main' : value ? 'success.main' : 'green.500';
const { darkMode } = useContext(DarkModeContext);
  return (
    <Box sx={{ width: '100%', maxWidth: 400,my:4}}>
      <FormControl
        fullWidth
        required={required}
        error={hasError}
        variant="standard"
        sx={{
          width: '100%',
          fontSize: '12px',
        }}
      >
        <Box sx={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
          {Icon && (
            <Box
              sx={{
                position: 'absolute',
                left: 0,
                top: '50%',
                transform: 'translateY(-50%)',
                color: iconColor,
                mx: 1.5,
                pointerEvents: 'none',
                zIndex: 1,
              }}
            >
              <Icon />
            </Box>
          )}
{/* 
          <InputLabel
            htmlFor={name}
            sx={{
              left: Icon ? 32 : 0,
              fontSize: '12px',
              color: hasError ? 'error.main' : value ? 'success.main' : 'grey.600',
            }}
          >
            {label}
          </InputLabel> */}

          <Select
            id={name}
            name={name}
            value={value}
            onChange={onChange}
            label={label}
            displayEmpty
            sx={{
              pl: Icon ? 5 : 1,
              fontSize: '12px',
              color: value ? 'text.primary' : 'grey.600',
              minWidth: '100%',
            }}
            MenuProps={{
              PaperProps: {
                sx: { fontSize: '12px' },
              },
            }}
          >
            <MenuItem value="" disabled sx={{ fontSize: '12px' }}>
              Select {label}
            </MenuItem>
            {options.map((opt, idx) => (
              <MenuItem key={idx} value={opt} sx={{ fontSize: '12px' }}>
                {opt}
              </MenuItem>
            ))}
          </Select>
        </Box>

        {hasError && (
          <FormHelperText sx={{ fontSize: '11px', ml: Icon ? 4 : 0 }}>
            {error}
          </FormHelperText>
        )}
      </FormControl>
    </Box>
  );
};

export default FloatingSelectWithIcon;




export const FloatingEvSelectWithIcon = ({
  icon: Icon,
  label,
  name,
  value = [],
  onChange,
  options = [],
  required = false,
  error = '',
}) => {
  const hasError = Boolean(error);
  const iconColor = hasError ? 'error.main' : value.length ? 'success.main' : 'green.500';

  const valueToLabel = Object.fromEntries(options.map(opt => [opt.value, opt.label]));

  return (
    <Box sx={{ width: '100%', maxWidth: 400, my: 2 }}>
      <FormControl fullWidth required={required} error={hasError} variant="standard">
        <Box sx={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
          {Icon && (
            <Box
              sx={{
                position: 'absolute',
                left: 0,
                top: '50%',
                transform: 'translateY(-50%)',
                color: iconColor,
                mx: 1.5,
                pointerEvents: 'none',
                zIndex: 1,
              }}
            >
              <Icon />
            </Box>
          )}
          <Select
            multiple
            id={name}
            name={name}
            value={value}
            onChange={(e) => {
              const selected = typeof e.target.value === 'string'
                ? e.target.value.split(',')
                : e.target.value;
              onChange({ target: { name, value: selected } });
            }}
            displayEmpty
            input={<OutlinedInput />}
            sx={{
              pl: Icon ? 5 : 1,
              fontSize: '12px',
              color: value.length ? 'text.primary' : 'grey.600',
              minWidth: '100%',
            }}
            renderValue={(selected) => {
              if (!selected.length) return `Select ${label}`;
              return selected.map(val => valueToLabel[val] || val).join(', ');
            }}
            MenuProps={{
              PaperProps: { sx: { fontSize: '12px' } },
            }}
          >
            {options.map((opt, idx) => (
              <MenuItem key={idx} value={opt.value} className='border-1 rounded-full p-1 bg-gray-100'>
                {opt.label}
              </MenuItem>
            ))}
          </Select>
        </Box>

        {hasError && (
          <FormHelperText sx={{ fontSize: '11px', ml: Icon ? 4 : 0 }}>
            {error}
          </FormHelperText>
        )}
      </FormControl>
    </Box>
  );
};



