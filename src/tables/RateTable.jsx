import React from 'react';

const RateTable = ({ rateDetails }) => {
  return (
    <tr>
      <td colSpan={25} className="p-1">
        <div className="p-4 rounded-sm  flex gap-2 items-center dark:bg-gray-900">
          <div className="text-sm font-semibold m-1 p-3 shadow-md bg-white">
            Rate Details
          </div>

          {/* Data Table */}
          <div className="overflow-x-auto shadow-md p-1 bg-white">
            <table className="w-full text-[10px] border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
              <thead >
                <tr className="bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300">
                  <th className="px-4 py-2 text-left">Card Number</th>
                  <th className="px-4 py-2 text-left">User Name</th>
                  <th className="px-4 py-2 text-left">Phone Number</th>
                  <th className="px-4 py-2 text-left">LCP</th>
                  <th className="px-4 py-2 text-left">Margin</th>
                  <th className="px-4 py-2 text-left">Contract Owner</th>
                  <th className="px-4 py-2 text-left">EMSP</th>
                  <th className="px-4 py-2 text-left">Rate Card Name</th>
                  <th className="px-4 py-2 text-left">Connection Fee</th>
                  <th className="px-4 py-2 text-left">Fixed Rate</th>
                  <th className="px-4 py-2 text-left">Par Unit Rate</th>
                  <th className="px-4 py-2 text-left">Rate Unit</th>
                  <th className="px-4 py-2 text-left">Tax Rate</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-gray-200 dark:border-gray-700">
                  <td className="px-4 py-2">1234 5678 9012 3456</td>
                  <td className="px-4 py-2">John Doe</td>
                  <td className="px-4 py-2">+91-9876543210</td>
                  <td className="px-4 py-2">LCP-2209</td>
                  <td className="px-4 py-2">12%</td>
                  <td className="px-4 py-2">ABC Energy Ltd</td>
                  <td className="px-4 py-2">GreenCharge Co</td>
                  <td className="px-4 py-2">Eco Saver Plan</td>
                  <td className="px-4 py-2">₹49.00</td>
                  <td className="px-4 py-2">₹25.00</td>
                  <td className="px-4 py-2">₹3.20</td>
                  <td className="px-4 py-2">kWh</td>
                  <td className="px-4 py-2">18%</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </td>
    </tr>
  );
};

export default RateTable;
