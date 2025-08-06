

export const floatingInput = (label, id, defaultValue, type = "text", Icon = null, disabled = false) => (
  <div className="relative z-0 w-full group">
    <input
      type={type}
      name={id}
      id={id}
      defaultValue={defaultValue}
      className="block py-2.5 px-0 w-full text-xs bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 focus:outline-none focus:ring-0 focus:border-green-600 peer"
      placeholder=" "
      disabled={disabled}
    />
    <label
      htmlFor={id}
      className="peer-focus:font-medium absolute flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:scale-75 peer-focus:-translate-y-6 peer-focus:text-green-600 dark:peer-focus:text-blue-500"
    >
      {Icon && <Icon className="w-3 h-3" aria-hidden="true" />}
      {label}
    </label>
  </div>
);

export const FloatingInputBox = ({
  label,
  id,
  value,
  onChange,
  error = null,
  type = "text",
  Icon = null,
  disabled = false,
}) => (
  <div className="relative z-0 w-full group">
    <input
      type={type}
      name={id}
      id={id}
      value={value}
      onChange={onChange}
      className={`block py-2.5 px-0 w-full text-xs bg-transparent border-0 border-b-2 appearance-none 
        ${error ? "border-red-500 focus:border-red-600" : "border-gray-300 focus:border-green-600"} 
        dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 peer`}
      placeholder=" " // ⬅️ Important for floating effect to work
      disabled={disabled}
    />
    <label
      htmlFor={id}
      className={`peer-focus:font-medium absolute flex items-center gap-1 text-xs duration-300 transform 
        -translate-y-6 scale-75 top-3 -z-10 origin-[0] 
        peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 
        peer-focus:scale-75 peer-focus:-translate-y-6 
        ${error ? "text-red-500" : "text-gray-500 peer-focus:text-green-600 dark:peer-focus:text-blue-500"}`}
    >
      {Icon && <Icon className="w-3 h-3" aria-hidden="true" />}
      {label}
    </label>
    {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
  </div>
);

// export const FloatingDateBox = ({
//   label,
//   name,
//   value,
//   onChange,
//   required = false,
// }) => {
//   // Ensure input value is in yyyy-mm-dd format
//   const formatDateForInput = (dateStr) => {
//     if (!dateStr) return "";
//     const [dd, mm, yyyy] = dateStr.split("-");
//     return `${yyyy}-${mm}-${dd}`;
//   };

//   const formatDateForOutput = (e) => {
//     const [yyyy, mm, dd] = e.target.value.split("-");
//     const formatted = `${dd}-${mm}-${yyyy}`;
//     onChange({ ...e, target: { ...e.target, value: formatted } });
//   };

//   return (
//     <div className="relative w-full z-0 group">
//       <input
//         type="date"
//         id={name}
//         name={name}
//         value={formatDateForInput(value)}
//         onChange={formatDateForOutput}
//         required={required}
//         placeholder=" "
//         className="block py-2.5 px-0 w-full text-xs bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-green-600 peer dark:text-white dark:border-gray-600"
//       />
//       <label
//         htmlFor={name}
//         className="absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] 
//           peer-focus:text-green-600 dark:peer-focus:text-blue-500 
//           peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 
//           peer-focus:scale-75 peer-focus:-translate-y-6"
//       >
//         {label}
//       </label>
//     </div>
//   );
// };

export const FloatingDateBox = ({
  label,
  name,
  value,
  onChange,
  required = false,
}) => {
  const formatDateForInput = (dateStr) => {
    if (!dateStr || !dateStr.includes("-")) return "";
    const parts = dateStr.split("-");
    if (parts.length === 3) {
      if (parts[0].length === 4) return dateStr;
      const [dd, mm, yyyy] = parts;
      return `${yyyy}-${mm}-${dd}`;
    }
    return "";
  };

  const handleDateChange = (e) => {
    const { value } = e.target;
    let formatted = "";
    if (value) {
      const [yyyy, mm, dd] = value.split("-");
      formatted = `${dd}-${mm}-${yyyy}`;
    }

    // 👇 Fake the event structure to be compatible with handleInputChange
    onChange({
      target: {
        name,
        value: formatted,
      },
    });
  };

  return (
    <div className="relative w-full z-0 group">
      <input
        type="date"
        id={name}
        name={name}
        value={formatDateForInput(value)}
        onChange={handleDateChange}
        required={required}
        placeholder=" "
        className="block py-2.5 px-0 w-full text-xs bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-green-600 peer dark:text-white dark:border-gray-600"
      />
      <label
        htmlFor={name}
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


export const floatingInputs = (
  label,
  id,
  value,
  type = "text",
  Icon = null,
  onChange,
  disabled = false,
  error = false,
  errorMessage = "",
  maxLength = null  // <-- NEW
) => (
  <div className="relative z-0 w-full group">
    <input
      type={type}
      name={id}
      id={id}
      value={value}
      onChange={onChange}
      className={`block py-2.5 px-0 w-full text-[11px] bg-transparent border-0 border-b-2 appearance-none focus:outline-none focus:ring-0 peer
        ${error ? "border-red-500 dark:border-red-400 focus:border-red-500" : "border-gray-300 dark:border-gray-600 focus:border-green-600"}
        dark:text-white`}
      placeholder=" "
      required
      disabled={disabled}
      maxLength={maxLength || undefined} // <-- Apply if passed
    />
    <label
      htmlFor={id}
      className={`peer-focus:font-medium absolute flex items-center gap-1 text-[11px] duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0]
        ${error ? "text-red-500" : "text-gray-500 dark:text-gray-400 peer-focus:text-green-600 dark:peer-focus:text-blue-500"}
        peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:scale-75 peer-focus:-translate-y-6`}
    >
      {Icon && <Icon className="w-3 h-3" aria-hidden="true" />}
      {label}
    </label>
    {error && errorMessage && (
      <p className="mt-1 text-[10px] text-red-500 dark:text-red-400">{errorMessage}</p>
    )}
  </div>
);

