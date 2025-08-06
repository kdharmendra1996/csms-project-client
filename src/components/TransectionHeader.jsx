import React from "react";
import { FiSearch, FiFilter } from "react-icons/fi";
import { BiRefresh } from "react-icons/bi";
import { MdCheckBox, MdCheckBoxOutlineBlank } from "react-icons/md";
import { Button } from "@mui/material";
import { DarkModeContext } from "../theme/DarkModeContext";

const transactionTypes = ["All", "Charging", "Topup"];

const TransectionHeader = ({
  searchTerm,
  handleSearchChange,
  setShowFilterModal,
  selectedType,
  setSelectedType,
  onRefreshClick,
}) => {
  const { darkMode } = React.useContext(DarkModeContext);

  return (
    <>
      {/* Search + Filter + Refresh */}
      <div className="flex flex-col sm:flex-row justify-between items-center mb-4 gap-3">
        <div className="relative flex items-center gap-2 w-full sm:w-auto">
          <FiSearch className="absolute left-3 text-gray-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={handleSearchChange}
            placeholder="Search by organisation or charge point..."
            className={`w-full sm:w-64 pl-10 pr-4 py-2 text-xs border rounded-md focus:outline-none ${
              darkMode
                ? "bg-blue-800 text-white placeholder-gray-400 border-gray-600"
                : "bg-white text-black placeholder-gray-500 border-gray-400 focus:border-green-500"
            }`}
          />
          <button
            onClick={() => setShowFilterModal(true)}
            title="Filter"
            className={`p-2 text-sm border rounded-md ${
              darkMode
                ? "border-gray-600 text-white hover:text-green-400"
                : "border-gray-400 text-gray-700 hover:text-green-600"
            }`}
          >
            <FiFilter size={16} />
          </button>
        </div>

        <Button
          onClick={onRefreshClick}
          variant="outlined"
          size="small"
          startIcon={<BiRefresh />}
        >
          Refresh
        </Button>
      </div>

      {/* Type Filter Buttons */}
      <div className="flex items-center gap-4 flex-wrap mb-4 text-sm">
        {transactionTypes.map((type) => {
          const isSelected = selectedType === type;
          return (
            <Button
              key={type}
              onClick={() => setSelectedType(type)}
              variant={isSelected ? "contained" : "outlined"}
              size="small"
              color={isSelected ? "success" : "inherit"}
              startIcon={
                isSelected ? (
                  <MdCheckBox size={18} />
                ) : (
                  <MdCheckBoxOutlineBlank size={18} />
                )
              }
              sx={{
  textTransform: "none",
  fontSize: "0.85rem",
  borderColor: darkMode ? "#666" : "#0ab418",
  color: darkMode ? "#ccc" : "#0ab418",
  bgcolor: isSelected
    ? darkMode
      ? "success.main"
      : "success.light"
    : darkMode
    ? "#1e293b"
    : "#fff",

  "&:hover": {
    bgcolor: isSelected ? "success.dark" : "action.hover",
  },
  "&:focus, &:focus-visible": {
    outline: "none",
    color: darkMode ? "#fff" : "#0ab418",
    bgcolor: darkMode ? "#0ab418" : "#fff",
    borderColor: "#0ab418",
  },
}}

            >
              {type}
            </Button>
          );
        })}
      </div>
    </>
  );
};

export default TransectionHeader;
