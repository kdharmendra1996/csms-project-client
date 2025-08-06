import React from "react";
import { FiSearch } from "react-icons/fi";
import { IoMdCheckboxOutline } from "react-icons/io";
import { MdOutlineCheckBoxOutlineBlank, MdOutlineRefresh } from "react-icons/md";
import { Button } from "@mui/material";
import { useDispatch } from "react-redux";
import { fetchLogsByChargeBoxId } from "../../hooks/csms/thunk/logThunk";


const LogsHeaderControls = ({
  searchTerm,
  setSearchTerm,
  liveMode,
  setLiveMode,
  chargeBoxId,
  darkMode = false,
}) => {
  const dispatch = useDispatch();

  return (
    <div className="flex flex-col sm:flex-row justify-between items-center gap-3 mb-4">
      <div className="flex items-center gap-2 w-full sm:w-auto">
        <div className="relative w-full sm:w-64">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search logs..."
            className={`pl-10 pr-4 py-2 text-xs border rounded-md w-full ${
              darkMode
                ? "bg-blue-800 text-white border-gray-600"
                : "bg-white border-gray-400"
            }`}
          />
        </div>

        <Button
          onClick={() => setLiveMode(!liveMode)}
          variant="contained"
          color="success"
          sx={{ bgcolor: "#0ab418", minWidth: "fit-content", padding: "6px 12px" }}
        >
          {liveMode ? <IoMdCheckboxOutline /> : <MdOutlineCheckBoxOutlineBlank />}
          <span className="ml-2 text-white text-[10px]">Live Mode</span>
        </Button>
      </div>

      <Button
        onClick={() => dispatch(fetchLogsByChargeBoxId(chargeBoxId))}
        variant="outlined"
        color="success"
        startIcon={<MdOutlineRefresh />}
        sx={{ textTransform: "none" }}
      >
        Refresh
      </Button>
    </div>
  );
};

export default LogsHeaderControls;
