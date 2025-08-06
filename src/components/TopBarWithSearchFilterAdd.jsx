import React from "react";
import { FiSearch, FiFilter } from "react-icons/fi";
import { useContext } from "react";
import { DarkModeContext } from "../theme/DarkModeContext";
import AddButton from "./AddButton";


const TopBarWithSearchFilterAdd = ({
  searchTerm,
  onSearchChange,
  onFilterClick,
  showFilter = false,
  allowedRoles = [],
  currentRole = "",
  addButtonLabel = "Add",
  addButtonTo = "/",
  showAddButton = true,
}) => {
  const { darkMode } = useContext(DarkModeContext);

  return (
    <div className="flex justify-between mb-3">
      {/* Search + Filter */}
      <div className="relative flex items-center gap-2 w-full max-w-md">
        <FiSearch className="absolute left-3 text-gray-400" />
        <input
          type="text"
          value={searchTerm}
          onChange={onSearchChange}
          placeholder="Search by name or email..."
          className={`w-full pl-10 pr-4 py-2 text-xs border rounded-md focus:outline-none ${
            darkMode
              ? "bg-blue-800 text-white placeholder-gray-400 border-gray-600"
              : "bg-white text-black placeholder-gray-500 border-gray-400 focus:border-green-500"
          }`}
        />
        {showFilter && (
          <button
            onClick={onFilterClick}
            className={`p-2 text-sm border rounded-md ${
              darkMode
                ? "border-gray-600 text-white hover:text-green-400"
                : "border-gray-400 text-gray-700 hover:text-green-600"
            }`}
            title="Filter"
          >
            <FiFilter size={16} />
          </button>
        )}
      </div>

      {/* Add Button */}
      {showAddButton && allowedRoles.includes(currentRole) && (
        <AddButton to={addButtonTo} label={addButtonLabel} />
      )}
    </div>
  );
};

export default TopBarWithSearchFilterAdd;
