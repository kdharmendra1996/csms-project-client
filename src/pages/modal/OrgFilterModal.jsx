import React, { useState } from "react";
import { FiFilter } from "react-icons/fi";
import { FloatingSelect } from "./Select/select";
import { FloatingInput } from "./Input/input";

const OrgFilterModal = ({ setShowFilterModal, onApplyFilter }) => {
  const [showDateForm, setShowDateForm] = useState(false);

  const [formData, setFormData] = useState({
    organization: "",
    city: "",
    orgType: "",
    createdAt: "",
    fromDate: "",
    toDate: "",
  });

  const resetForm = () => {
    setFormData({
      organization: "",
      city: "",
      orgType: "",
      createdAt: "",
      fromDate: "",
      toDate: "",
    });
    setShowDateForm(false);
  };

  const showDateToForm = (e) => setShowDateForm(e.target.checked);

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-end mt-12">
      <div
        className="absolute inset-0 modal-layer z-40"
        onClick={() => setShowFilterModal(false)}
      ></div>

      <div className="relative z-50 w-full max-w-md h-full bg-white shadow-xl overflow-y-auto transition-transform duration-300">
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

        {/* Form */}
        <form className="space-y-6 p-4">
          <FloatingSelect
            id="organization"
            label="Organization"
            value={formData.organization}
            options={["-- Select Organization --", "Org A", "Org B"]}
            onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
          />

          <FloatingInput
            id="city"
            label="City"
            value={formData.city}
            onChange={(e) => setFormData({ ...formData, city: e.target.value })}
          />

          <FloatingSelect
            id="orgType"
            label="Organization Type"
            value={formData.orgType}
            options={["-- Select Type --", "Private", "Government", "NGO"]}
            onChange={(e) => setFormData({ ...formData, orgType: e.target.value })}
          />

          <FloatingInput
            id="createdAt"
            label="Created At"
            type="text"
            value={formData.createdAt}
            onChange={(e) => setFormData({ ...formData, createdAt: e.target.value })}
          />

          {/* Date range toggle */}
          <div className="mb-2">
            <input
              type="checkbox"
              id="date-toggle"
              className="w-4 h-4 text-green-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-green-500"
              onChange={showDateToForm}
              checked={showDateForm}
            />
            <label htmlFor="date-toggle" className="ml-2">Date Range</label>
          </div>

          {showDateForm && (
            <div className="space-y-5">
              <FloatingInput
                id="fromDate"
                label="From Date"
                type="date"
                value={formData.fromDate}
                onChange={(e) => setFormData({ ...formData, fromDate: e.target.value })}
              />
              <FloatingInput
                id="toDate"
                label="To Date"
                type="date"
                value={formData.toDate}
                onChange={(e) => setFormData({ ...formData, toDate: e.target.value })}
              />
            </div>
          )}
        </form>

        {/* Footer */}
        <div className="mt-6 flex justify-between px-4 pb-6 border-t pt-4">
          <button
            onClick={() => {
              onApplyFilter(formData); // Send to parent
              setShowFilterModal(false);
            }}
            className="px-4 py-2 text-sm bg-green-600 text-white rounded-full hover:bg-green-700 shadow-md transition"
          >
            Apply Filter
          </button>

          <button
            onClick={resetForm}
            className="px-4 py-2 text-sm bg-gray-100 border border-gray-300 rounded-full hover:bg-gray-200 transition"
          >
            Reset Filter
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

export default OrgFilterModal;
