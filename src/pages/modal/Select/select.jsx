
import { FiFilter, FiCalendar, FiChevronDown } from "react-icons/fi";


export const FloatingSelect = ({ label, id, options = [] }) => (
  <div className="relative">
    {/* Dropdown Icon */}
    <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-gray-600">
      <FiChevronDown size={16} />
    </div>

    <select
      id={id}
      required
      className="peer w-full pl-3 pr-8 border-[1.8px] rounded-sm border-gray-400 text-gray-800 bg-transparent appearance-none pt-5 pb-2 text-sm focus:outline-none focus:border-green-600"
    >
      <option value="" disabled selected hidden></option>
      {options.map((opt, i) => (
        <option key={i} value={opt}>
          {opt}
        </option>
      ))}
    </select>

    <label
      htmlFor={id}
      className="absolute left-3 top-2 text-sm text-gray-400 transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-400 peer-focus:top-0 peer-focus:text-xs peer-focus:text-green-600 bg-white px-1"
    >
      {label}
    </label>
  </div>
);