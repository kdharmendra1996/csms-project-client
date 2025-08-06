import React, { useEffect, useState } from "react";
import {
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText,
  ListItemIcon,
  ListItemText,
} from "@mui/material";

const FloatSelectCountry = ({
  label,
  name,
  value,
  onChange,
  options = [],
  placeholder = "Select...",
  error = false,
  errorMessage = "",
  sx = {},
  fontSize = "14px",
  disabled = false,
  showFlag = false,
  primaryColor = "#1976d2",
  lightGray = "#ccc",
}) => {
  const [hasValue, setHasValue] = useState(!!value);

  useEffect(() => {
    setHasValue(!!value);
  }, [value]);

  return (
    <FormControl
      fullWidth
      variant="standard"
      error={error}
      disabled={disabled}
      sx={{
        width: "400px",
        ...sx,
        backgroundColor: disabled ? "#f9f9f9" : "white",
        "& .MuiInputBase-root": {
          fontSize,
          color: disabled ? "#aaa" : "#333",
        },
        "& .MuiInputLabel-root": {
          fontSize,
          color: error ? "red" : "#555",
        },
        "& .MuiInputLabel-root.Mui-focused": {
          color: error ? "red" : primaryColor,
        },
        "& .MuiInput-underline:before": {
          borderBottomColor: error ? "red" : lightGray,
          borderBottomWidth: "1px",
        },
        "& .MuiInput-underline:hover:before": {
          borderBottomColor: error ? "red" : primaryColor,
          borderBottomWidth: "1.5px",
        },
        "& .MuiInput-underline:after": {
          borderBottomColor: error ? "red" : primaryColor,
          borderBottomWidth: "2px",
        },
        "& .MuiFormHelperText-root": {
          fontSize: "10px",
          marginTop: "4px",
          color: error ? "red" : "#666",
        },
      }}
    >
      <InputLabel shrink={hasValue}>{label}</InputLabel>
      <Select
        name={name}
        value={value || ""}
        onChange={(e) => onChange(e.target.value)}
        displayEmpty
        notched={hasValue}
      >
        {/* <MenuItem value="" disabled>
          {placeholder}
        </MenuItem> */}
        {options.map((opt) => (
        <MenuItem key={opt.value} value={opt.value}>
  {showFlag ? (
    <div className="flex justify-center items-center gap-1">
      <ListItemIcon sx={{ minWidth: 0 }}>
        <img
          src={`https://flagcdn.com/w40/${opt.value.toLowerCase()}.png`}
          alt={opt.label}
          style={{ width: 24, height: 10, marginRight: 8 }}
        />
      </ListItemIcon>
      <ListItemText
        primary={opt.label}
        primaryTypographyProps={{ sx: { fontSize: "10px",color:'gray' } }}
      />
    </div>
  ) : (
    <ListItemText
      primary={opt.label}
      primaryTypographyProps={{ sx: { fontSize: "10px" } }}
    />
  )}
</MenuItem>


        ))}
      </Select>
      {error && <FormHelperText>{errorMessage}</FormHelperText>}
    </FormControl>
  );
};

export default FloatSelectCountry;
