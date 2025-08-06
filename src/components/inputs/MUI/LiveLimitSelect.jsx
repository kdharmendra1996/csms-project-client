// components/LiveLimitSelect.jsx
import React from "react";
import { FormControl, InputLabel, MenuItem, Select } from "@mui/material";
import { lightGreen } from "@mui/material/colors";

const LiveLimitSelect = ({
  value,
  onChange,
  label = "Live mode entries",
  disabled = false,
  error = false,
  width = "300px",
  fontSize = "12px",
  lightGray = "#d0d0d0",
  options = [10, 30, 50, 100],
  sx = {},
}) => {
  const greenShade = lightGreen[500]; // use consistent green shade

  return (
    <FormControl
      size="medium"
      disabled={disabled}
      sx={{
        width,
        backgroundColor: disabled ? "#f9f9f9" : "white",
        ...sx,
        "& .MuiInputBase-root": {
          fontSize,
          color: disabled ? "#aaa" : "#333",
        },
        "& .MuiInputLabel-root": {
          fontSize,
          color: error ? "red" : "#555",
        },
        "& .MuiInputLabel-root.Mui-focused": {
          color: error ? "red" : greenShade,
        },
        "& .MuiInput-underline:before": {
          borderBottomColor: error ? "red" : lightGray,
          borderBottomWidth: "1px",
        },
        '& .MuiInputLabel-root.Mui-focused': {
          color: error ? 'red' : greenShade,
        },
        "& .MuiInput-underline:hover:before": {
          borderBottomColor: error ? "red" : greenShade,
          borderBottomWidth: "1.5px",
        },
        
        "& .MuiInput-underline:after": {
          borderBottomColor: error ? "red" : greenShade,
          borderBottomWidth: "2px",
        },
        "& .MuiFormHelperText-root": {
          fontSize: "9px",
          marginTop: "4px",
          color: error ? "red" : "#666",
        },
      }}
    >
      <InputLabel id="live-entry-limit-label">{label}</InputLabel>
      <Select
        labelId="live-entry-limit-label"
        value={value}
        onChange={onChange}
        label={label}
      >
        {options.map((val) => (
          <MenuItem key={val} value={val}>
            {val}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
};

export default LiveLimitSelect;
