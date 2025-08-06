  // Floating Select Component
  import { FaChevronDown } from "react-icons/fa";
import { RiArrowDropDownFill } from "react-icons/ri";

  export const floatingSelect = (label, id, defaultValue, options = [], disabled = false) => (
    <div className="relative z-0 w-full group">
      <div className="relative">
 <select
        id={id}
        name={id}
        defaultValue={defaultValue}
        className="block py-2.5 px-0 w-full text-xs bg-transparent border-0 border-b-2 border-gray-300 dark:text-white dark:border-gray-600
         appearance-none focus:outline-none focus:ring-0 focus:border-green-600 peer"
        required
        disabled={disabled}

      >
        <option value="" disabled hidden></option>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-400">
        <RiArrowDropDownFill className="text-lg" />
      </div>
       </div>
       
      <label
        htmlFor={id}
        className="absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:text-green-600 dark:peer-focus:text-blue-500 peer-placeholder-shown:translate-y-0
         peer-placeholder-shown:scale-100 peer-focus:scale-75 peer-focus:-translate-y-6"
      >
        {label}
      </label>
     
     
    </div>
  );


// Floating Select Component
export const floatingSelect1 = (label, id, defaultValue, options = [], disabled = false) => (
  <div className="relative z-0 w-full group">
    <div className="relative">
      <select
        id={id}
        name={id}
        defaultValue={defaultValue}
        className="block appearance-none py-2.5 px-0  w-full text-xs bg-transparent border-0 border-b-2 border-gray-300 dark:text-white dark:border-gray-600 focus:outline-none focus:ring-0 focus:border-green-600 peer"
        required
        disabled={disabled}

      >
        <option value="" disabled hidden></option>
        {options.map((option) => (
          <option key={option}
          
          >{option}</option>
        ))}
      </select>

      {/* Dropdown Icon */}
      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-500">
        <FaChevronDown className="text-xs" />
      </div>
    </div>

    {/* Floating Label */}
    <label
      htmlFor={id}
      className="absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:text-green-600 dark:peer-focus:text-blue-500 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:scale-75 peer-focus:-translate-y-6"
    >
      {label}
    </label>
  </div>
);

export const floatingSelect2 = (
  label,
  name,
  value,
  options,
  onChange,
  disabled = false,
  error = false,
  errorMessage = ""
) => (
  <div className="relative w-full">
    <label
      htmlFor={name}
      className={`absolute text-xs duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0]
        ${
          error
            ? "text-red-500 dark:text-red-400"
            : "text-gray-500 dark:text-gray-400 peer-focus:text-green-600 dark:peer-focus:text-blue-500"
        }
        peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:scale-75 peer-focus:-translate-y-6`}
    >
      {label}
    </label>
    <select
      id={name}
      name={name}
      value={value}
      onChange={onChange}
      disabled={disabled}
      required
      className={`block appearance-none py-2.5 px-0 w-full text-xs bg-transparent border-0 border-b-2 peer
        ${error ? "border-red-500 dark:border-red-400 focus:border-red-500 dark:focus:border-red-400" : "border-gray-300 dark:border-gray-600 focus:border-green-600 dark:focus:border-blue-500"}
        ${disabled ? "cursor-not-allowed opacity-70" : ""}
        dark:text-white focus:outline-none focus:ring-0`}
    >
      <option value="" disabled>Select {label}</option>
      {options.map((option) =>
        typeof option === "string" ? (
          <option key={option} value={option}>
            {option}
          </option>
        ) : (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        )
      )}
    </select>
    {error && errorMessage && (
      <p className="mt-1 text-[10px] text-red-500 dark:text-red-400">{errorMessage}</p>
    )}
  </div>
);



export const floatingSelects = (label, name, value, options = [], onChange, required = false) => {
  return (
    <div className="relative w-full z-0 group">
      <div className="relative">
      <select
        name={name}
        value={value}
        onChange={onChange}
        required={required}
         className="block py-2.5 px-0 w-full text-xs bg-transparent border-0 border-b-2 border-gray-300 dark:text-white dark:border-gray-600
         appearance-none focus:outline-none focus:ring-0 focus:border-green-600 peer"
      >
        <option value="" disabled>{`Select ${label}`}</option>
        {options.map((option) => (
         <option
              key={option}
              value={option}
              className="bg-white text-green-7000 p-2 hover:bg-green-200"
            >
              {option}
            </option>
        ))}
      </select>
      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-400">
        <RiArrowDropDownFill className="text-lg" />
      </div>
       </div>
      <label
         className="absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] 
        peer-focus:text-green-600 dark:peer-focus:text-blue-500 
        peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 
        peer-focus:scale-75 peer-focus:-translate-y-6"
      >
        {label}
      </label>
    </div>
  );
};



export const FloatingSelectBox = ({
  label,
  name,
  value,
  options = [],
  onChange,
  error = null,
  required = false,
  disabled = false,
}) => {
  return (
    <div className="relative w-full z-0 group">
      <div className="relative">
        <select
          name={name}
          id={name}
          value={value}
          onChange={onChange}
          required={required}
          disabled={disabled}
          className={`block py-2.5 px-0 w-full text-xs bg-transparent border-0 border-b-2 appearance-none
            ${error ? "border-red-500 focus:border-red-600" : "border-gray-300 focus:border-green-600"}
            dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 peer`}
        >
          <option value="" disabled>{`Select ${label}`}</option>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-400">
          <RiArrowDropDownFill className="text-lg" />
        </div>
      </div>
      <label
        htmlFor={name}
        className={`absolute text-sm duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0]
          peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100
          peer-focus:scale-75 peer-focus:-translate-y-6
          ${error ? "text-red-500" : "text-gray-500 peer-focus:text-green-600 dark:peer-focus:text-blue-500"}`}
      >
        {label}
      </label>
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
};

export const FloatingSelectType = ({
  label,
  name,
  value,
  options = [],
  onChange,
  error = null,
  required = false,
  disabled = false,
}) => {
  return (
    <div className="relative w-full z-0 group">
      <div className="relative">
        <select
          name={name}
          id={name}
          value={value}
          onChange={onChange}
          required={required}
          disabled={disabled}
          className={`block py-2.5 px-0 w-full text-xs bg-transparent border-0 border-b-2 appearance-none
            ${error ? "border-red-500 focus:border-red-600" : "border-gray-300 focus:border-green-600"}
            dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 peer`}
        >
          <option value="" disabled>{`Select ${label}`}</option>
          {options.map(({ label, value }) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-400">
          <RiArrowDropDownFill className="text-lg" />
        </div>
      </div>
      <label
        htmlFor={name}
        className={`absolute text-sm duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0]
          peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100
          peer-focus:scale-75 peer-focus:-translate-y-6
          ${error ? "text-red-500" : "text-gray-500 peer-focus:text-green-600 dark:peer-focus:text-blue-500"}`}
      >
        {label}
      </label>
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
};




const VendorSelectBox = ({
  label = "Select Vendor",
  name = "vendor",
  value,
  organizations = [],
  onChange,
  required = false,
  error = null,
}) => {
  const vendorOptions = organizations
    ?.filter((org) => org.orgType === "VENDOR")
    ?.map((org) => ({
      label: org.orgName,
      value: org.orgId,
    })) || [];

  return (
    <div className="relative w-full z-0 group">
      <div className="relative">
        <select
          name={name}
          id={name}
          value={value}
          onChange={onChange}
          required={required}
          className={`block py-2.5 px-0 w-full text-xs bg-transparent border-0 border-b-2 appearance-none
            ${error ? "border-red-500 focus:border-red-600" : "border-gray-300 focus:border-green-600"}
            dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 peer`}
        >
          {/* <option value="" disabled>Select {label}</option> */}
          {vendorOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-400">
          <RiArrowDropDownFill className="text-lg" />
        </div>
      </div>
      <label
        htmlFor={name}
        className={`absolute text-sm duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0]
          peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100
          peer-focus:scale-75 peer-focus:-translate-y-6
          ${error ? "text-red-500" : "text-gray-500 peer-focus:text-green-600 dark:peer-focus:text-blue-500"}`}
      >
        {label}
      </label>
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
};

export default VendorSelectBox;



export const OrgSelectBox = ({
  label = "Select Organization",
  name,
  value,
  organizations = [],
  orgType = "", // filter based on this
  onChange,
  required = false,
  error = null,
}) => {
 const filteredOptions = organizations
  ?.filter((org) => org.orgType?.toUpperCase() === orgType?.toUpperCase())
  ?.map((org) => ({
    label: org.orgName,
    value: org.orgId,
  })) || [];

console.log("Filtered options:", filteredOptions);

  return (
    <div className="relative w-full z-0 group">
      <div className="relative">
        <select
          name={name}
          id={name}
          value={value}
          onChange={onChange}
          required={required}
          className={`block py-2.5 px-0 w-full text-xs bg-transparent border-0 border-b-2 appearance-none
            ${error ? "border-red-500 focus:border-red-600" : "border-gray-300 focus:border-green-600"}
            focus:outline-none focus:ring-0 peer`}
        >
          <option value="" disabled>Select {label}</option>
          {filteredOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-400">
          <RiArrowDropDownFill className="text-lg" />
        </div>
      </div>
      <label
        htmlFor={name}
        className={`absolute text-sm duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0]
          peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100
          peer-focus:scale-75 peer-focus:-translate-y-6
          ${error ? "text-red-500" : "text-gray-500 peer-focus:text-green-600"}`}
      >
        {label}
      </label>
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
};






export const FloatingSelectBox1 = ({
  label,
  name,
  value,
  options = [],
  onChange,
  error = null,
  required = false,
  disabled = false,
}) => {
  return (
    <div className="relative w-full z-0 group">
      <div className="relative">
        <select
          name={name}
          id={name}
          value={value}
          onChange={onChange}
          required={required}
          disabled={disabled}
          className={`block py-2.5 px-0 w-full text-xs bg-transparent border-0 border-b-2 appearance-none
            ${error ? "border-red-500 focus:border-red-600" : "border-gray-300 focus:border-green-600"}
            dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 peer`}
        >
          <option value="" disabled>{`Select ${label}`}</option>
          {options.map((option, index) => {
            // Handle both string and object options
            const optionValue = typeof option === 'object' ? option.value : option;
            const optionLabel = typeof option === 'object' ? option.label : option;

            return (
              <option key={optionValue || index} value={optionValue}>
                {optionLabel}
              </option>
            );
          })}
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-400">
          <RiArrowDropDownFill className="text-lg" />
        </div>
      </div>

      <label
        htmlFor={name}
        className={`absolute text-sm duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0]
          peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100
          peer-focus:scale-75 peer-focus:-translate-y-6
          ${error ? "text-red-500" : "text-gray-500 peer-focus:text-green-600 dark:peer-focus:text-blue-500"}`}
      >
        {label}
      </label>

      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
};



import { TextField, MenuItem } from '@mui/material';



export const CustomSelectField = ({
  label,
  name,
  value,
  onChange,
  required = false,
  error = false,
  options = [],
  disabled = false,
  sx = {},
}) => {
  const fontSize = '12px';

  return (
    <TextField
      select
      label={label}
      name={name}
      value={value}
      onChange={onChange}
      required={required}
      fullWidth
      size="small"
      variant="standard"
      margin="normal"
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
        '& .MuiFormHelperText-root': {
          fontSize: '10px',
          marginTop: '4px',
        },
      }}
    >
      {/* <MenuItem value="" disabled>
        {`Select ${label}`}
      </MenuItem> */}
      {options.map((option) => (
        <MenuItem sx={{fontSize:'11px'}} key={option.orgId} value={option.orgId}>
          {option.orgName}
        </MenuItem>
      ))}
    </TextField>
  );
};





export const CustomSelectFieldOrg = ({
  label,
  name,
  value,
  onChange,
  required = false,
  options = [],
  error = null,
  disabled = false,
}) => {
  const hasOptions = options && options.length > 0;

  return (
    <div className="relative w-full z-0 group">
      <div className="relative">
        <select
          name={name}
          id={name}
          value={value}
          onChange={onChange}
          required={required}
          disabled={disabled}
          className={`block py-2.5 px-0 w-full text-xs bg-transparent border-0 border-b-2 appearance-none
            ${error ? "border-red-500 focus:border-red-600" : "border-gray-300 focus:border-green-600"}
            dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 peer`}
        >
          <option value="" disabled>
            {`Select ${label}`}
          </option>

          {hasOptions ? (
            options.map((option, index) => (
              <option
                key={option?.orgId || index}
                value={option?.orgId || ""}
                className="bg-white text-green-700 p-5 hover:bg-green-200"
              >
                {option?.orgName || "Unnamed Organization"}
              </option>
            ))
          ) : (
            <option disabled className="text-center p-2 text-gray-400">
              — None Found —
            </option>
          )}
        </select>

        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-400">
          <RiArrowDropDownFill className="text-lg" />
        </div>
      </div>

      <label
        htmlFor={name}
        className={`absolute text-sm duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0]
          peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100
          peer-focus:scale-75 peer-focus:-translate-y-6
          ${error ? "text-red-500" : "text-gray-500 peer-focus:text-green-600 dark:peer-focus:text-blue-500"}`}
      >
        {label}
      </label>

      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
};

