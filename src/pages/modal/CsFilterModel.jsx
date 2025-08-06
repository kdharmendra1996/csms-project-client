import React, { useState } from "react";
import { FiFilter, FiCalendar, FiChevronDown } from "react-icons/fi";
import { FloatingSelect } from "./Select/select";
import { FloatingInput } from "./Input/input";



const CsFilterModal = ({ setShowFilterModal }) => {
   const [showDateForm, setShowDateForm] = useState(false);

  const showDateToForm = (e) => {
    setShowDateForm(e.target.checked);
  };
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-end ">
      
      <div
        className="absolute inset-0 modal-layer z-40"
        onClick={() => setShowFilterModal(false)}
      ></div>

     
      <div className="relative z-50 w-full max-w-md h-full bg-white shadow-xl  overflow-y-auto transition-transform duration-300">
        {/* Header */}
        <div className="flex items-center justify-between p-6 bg-gradient-to-r from-green-50 to-green-200 rounded-tl-2xl mb-6 shadow-md">
          <div className="flex items-center gap-2 text-xl font-semibold text-gray-800">
            <span className="font-semibold">Apply Filter</span>
          </div>
          <button
            onClick={() => setShowFilterModal(false)}
            className="text-gray-500 hover:text-red-500 text-lg font-bold"
          >
            ✕
          </button>
        </div>

         <div className="flex items-center gap-2 mx-1 my-1 bg-green-50 font-semibold text-gray-800 p-2 hover:bg-green-200 hover:rounded-sm">
            <FiFilter className="text-green-600 text-sm" />
            <span className="font-semibold text-xs uppercase text-gray-400">Filter</span>
          </div>

      
        <form className="space-y-6 p-4">
          <FloatingSelect
            id="organization"
            label="Organization"
            options={["Org A", "Org B"]}
          />
          <FloatingSelect
            id="locations"
            label="Location"
            options={["Org A", "Org B"]}
          />
          <FloatingInput id="chargePointId" label="Charge Point ID" />
          <FloatingInput id="city" label="Charge Point Name" />
          <FloatingInput id="city" label="City" />
         <FloatingInput id="shortCode" label="Short Code" />
          <FloatingSelect
            id="connactorStatus"
            label="Connector Satatus"
            options={["Public", "Captive", "Restricted"]}
          />
          <FloatingSelect
            id="organization"
            label="Registration Status"
            options={["Org A", "Org B"]}
          />
          <FloatingSelect
            id="organization"
            label="Charge Status"
            options={["Org A", "Org B"]}
          />
          <FloatingSelect
            id="organization"
            label="Created At"
            options={["Org A", "Org B"]}
          />
         
         {
          showDateForm &&(
         <div className="space-y-5">
            <FloatingInput id="fromDate" label="From Date" type="date" />
          <FloatingInput id="toDate" label="To Date" type="date" />
          </div>

          )
         }
         <div className="mb-2">
        <input type="checkbox" id="date-toggle"
        className="w-4 h-4 text-green-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-green-500 dark:focus:ring-green-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
        onChange={showDateToForm} />
        <label htmlFor="date-toggle" className="ml-2">Date Range</label>
      </div>
      
        </form>

        {/* Footer */}
        <div className="mt-6 flex justify-start gap-3 border-t pt-4 px-4">
        
          <button
            onClick={() => {
              // Apply filter logic here
              setShowFilterModal(false);
            }}
            className="px-4 py-2 text-sm bg-green-600 text-white rounded-full hover:bg-green-700 shadow-md transition"
          >
            Apply Filter
          </button>

            <button
            onClick={() => setShowFilterModal(false)}
            className="px-4 py-2 text-sm bg-gray-100 border border-gray-300 rounded-full hover:bg-gray-200 transition"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default CsFilterModal;
