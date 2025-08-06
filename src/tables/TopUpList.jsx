import React, { useContext } from "react";
import { DarkModeContext } from "../theme/DarkModeContext";


const TopUpList = () => {
  const { darkMode } = useContext(DarkModeContext);

  return (
    <table className="min-w-[1600px] w-full border-collapse text-xs">
      <thead
        className={`sticky top-0 z-10 uppercase text-[9px] font-semibold ${
          darkMode ? "bg-blue-900 text-gray-300" : "bg-green-100 t-1"
        }`}
      >
        <tr>
          <th className="px-4 py-2 whitespace-nowrap">Phone Number</th>
          <th className="px-4 py-2">Transaction Type</th>
          <th className="px-4 py-2">Status</th>
          <th className="px-4 py-2">Amount</th>
          <th className="px-4 py-2">Transaction Date</th>
          <th className="px-4 py-2">Update Date</th>
          <th className="px-4 py-2">Credit Amount Used</th>
          <th className="px-4 py-2">Expiry Date</th>
          <th className="px-4 py-2">Coupon Code</th>
          <th className="px-4 py-2">Payment Vendor</th>
          <th className="px-4 py-2">Payment Method</th>
          <th className="px-4 py-2">Payment Id</th>
          <th className="px-4 py-2">Order Id</th>
          <th className="px-4 py-2">Payment Status</th>
          <th className="px-4 py-2">Transaction Fee</th>
          <th className="px-4 py-2">Transaction Tax</th>
          <th className="px-4 py-2">Settled</th>
        </tr>
      </thead>
      <tbody className={darkMode ? "text-white" : "text-gray-800"}>
        {/* Add rows here */}
      </tbody>
    </table>
  );
};

export default TopUpList;
