// import React, { useContext, useState } from 'react';
// import { TbDeviceLandlinePhone } from 'react-icons/tb';
// import { DarkModeContext } from '../../../theme/DarkModeContext';
// import FloatingSelect from '../../../components/inputs/MUI/FloatingSelect';
// import FloatInput from '../../../components/inputs/MUI/FloatInput';

// const AddTariff = () => {
//   const { darkMode } = useContext(DarkModeContext);

//   const [formData, setFormData] = useState({
//     tariff: {
//       rateCard: '',
//       connectionFee: '',
//       minimumBalance: '',
//       taxRate: '',
//     },
//   });

//   const handleTariffChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       tariff: {
//         ...prev.tariff,
//         [name]: value || '',
//       },
//     }));
//   };

//   return ( 
//      <div
//       className={`mt-4 p-6 shadow space-y-6 transition-colors duration-300 ${
//         darkMode ? 'bg-gradient-to-br from-blue-950 to-blue-800 text-white' : 'bg-white t-1'
//       }`}
//     >
//       <div className="flex items-center justify-between gap-2 t-1">
//         <div className="flex items-center gap-2">
//           <TbDeviceLandlinePhone size={25} />
//           <h2 className="font-semibold">Tariff Information</h2>
//         </div>
//       </div>

//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//         <FloatingSelect
//           label="Rate Card"
//           name="rateCard"
//           value={formData.tariff.rateCard}
//           onChange={handleTariffChange}
//           options={["PES-T7-Z123", "Inactive", "Pending"]}
//         />
//       </div>

//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//         <FloatInput
//           label="Connection Fee"
//           name="connectionFee"
//           value={formData.tariff.connectionFee}
//           onChange={handleTariffChange}
//           type="number"
//         />
//         <FloatInput
//           label="Minimum Balance"
//           name="minimumBalance"
//           value={formData.tariff.minimumBalance}
//           onChange={handleTariffChange}
//           type="number"
//         />
//         <FloatInput
//           label="Tax Rate (%)"
//           name="taxRate"
//           value={formData.tariff.taxRate}
//           onChange={handleTariffChange}
//           type="number"
//         />
//       </div>

//       <div className="mt-2">
//         <table className="w-full table-auto border-collapse text-sm">
//           <thead
//             className={`sticky top-0 z-10 text-[10px] font-semibold uppercase ${
//               darkMode ? "bg-blue-900 text-gray-300" : "bg-green-100"
//             }`}
//           >
//             <tr>
//               {["Time slots (Hours)", "Fixed Rate", "Per Unit Rate"].map((col, idx) => (
//                 <th key={idx} className="px-4 py-2 whitespace-nowrap">{col}</th>
//               ))}
//             </tr>
//           </thead>
//           <tbody className={`text-[11px] ${darkMode ? "text-white" : "text-gray-800"}`}>
//             <tr className="text-center">
//               <td className="border px-4 py-2">00:00 - 06:00</td>
//               <td className="border px-4 py-2">₹20</td>
//               <td className="border px-4 py-2">₹5/unit</td>
//             </tr>
//             <tr className="text-center">
//               <td className="border px-4 py-2">06:00 - 18:00</td>
//               <td className="border px-4 py-2">₹25</td>
//               <td className="border px-4 py-2">₹6/unit</td>
//             </tr>
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default AddTariff;

import React, { useContext, useState, forwardRef, useImperativeHandle } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { TbDeviceLandlinePhone } from 'react-icons/tb';
import { DarkModeContext } from '../../../theme/DarkModeContext';
import FloatingSelect from '../../../components/inputs/MUI/FloatingSelect';
import FloatInput from '../../../components/inputs/MUI/FloatInput';
import { tariffSchema } from '../../../validations/validationSchema';

const RATE_CARD_OPTIONS = ["PES-T7-Z123", "Inactive", "Pending"];
const TIME_SLOTS = [
  { period: "00:00 - 06:00", fixedRate: "₹20", perUnitRate: "₹5/unit" },
  { period: "06:00 - 18:00", fixedRate: "₹25", perUnitRate: "₹6/unit" },
  { period: "18:00 - 00:00", fixedRate: "₹30", perUnitRate: "₹7/unit" }
];

const AddTariff = forwardRef((props, ref) => {
  const { darkMode } = useContext(DarkModeContext);
  
  const { control, trigger, getValues, formState: { errors } } = useForm({
    resolver: yupResolver(tariffSchema),
    defaultValues: {
      rateCard: '',
      connectionFee: '',
      minimumBalance: '',
      taxRate: ''
    },
    mode: 'onBlur'
  });

  // Expose validation method to parent
  useImperativeHandle(ref, () => ({
    validateAndGetData: async () => {
      const isValid = await trigger();
      return isValid ? getValues() : null;
    }
  }));

  return (
    <div
      className={`mt-4 p-6 rounded-lg shadow space-y-6 transition-colors duration-300 ${
        darkMode 
          ? 'bg-gradient-to-br from-blue-950 to-blue-800 text-white'
          : 'bg-white text-gray-900 border border-gray-200'
      }`}
    >
      <div className="flex items-center gap-2">
         <div className={`p-2 rounded-lg ${darkMode ? 'bg-blue-800' : 'bg-green-50'}`}>
                <TbDeviceLandlinePhone 
          size={25} 
          className="text-green-600"
        />
                        </div>
       
        <h2 className={`font-semibold text-lg ${darkMode ? 'text-white' : 'text-gray-800'}`}>
          Tariff Information
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Rate Card Selection */}
        <Controller
          name="rateCard"
          control={control}
          render={({ field }) => (
            <FloatingSelect
              {...field}
              label="Rate Card"
              options={RATE_CARD_OPTIONS.map(option => ({ 
                label: option, 
                value: option 
              }))}
              error={!!errors.rateCard}
              helperText={errors.rateCard?.message}
              variant="standard"
            />
          )}
        />

        {/* Connection Fee */}
        <Controller
          name="connectionFee"
          control={control}
          render={({ field }) => (
            <FloatInput
              {...field}
              label="Connection Fee (₹)"
              type="number"
              inputProps={{ min: 0, step: 0.01 }}
              error={!!errors.connectionFee}
              helperText={errors.connectionFee?.message}
            />
          )}
        />

        {/* Minimum Balance */}
        <Controller
          name="minimumBalance"
          control={control}
          render={({ field }) => (
            <FloatInput
              {...field}
              label="Minimum Balance (₹)"
              type="number"
              inputProps={{ min: 0 }}
              error={!!errors.minimumBalance}
              helperText={errors.minimumBalance?.message}
            />
          )}
        />

        {/* Tax Rate */}
        <Controller
          name="taxRate"
          control={control}
          render={({ field }) => (
            <FloatInput
              {...field}
              label="Tax Rate (%)"
              type="number"
              inputProps={{ min: 0, max: 100, step: 0.1 }}
              error={!!errors.taxRate}
              helperText={errors.taxRate?.message}
            />
          )}
        />
      </div>

      {/* Rate Table */}
      <div className="mt-4 overflow-x-auto">
        <table className="w-full table-auto border-collapse text-sm">
          <thead
            className={`sticky top-0 z-10 text-xs font-semibold uppercase ${
              darkMode ? "bg-blue-900 text-gray-300" : "bg-green-100 text-gray-700"
            }`}
          >
            <tr>
              {["Time slots (Hours)", "Fixed Rate", "Per Unit Rate"].map((col, idx) => (
                <th key={idx} className="px-4 py-3 whitespace-nowrap text-left">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className={`divide-y ${
            darkMode ? "divide-blue-800 text-white" : "divide-gray-200 text-gray-800"
          }`}>
            {TIME_SLOTS.map((slot, index) => (
              <tr key={index} className="hover:bg-opacity-10 hover:bg-green-500">
                <td className="px-4 py-3">{slot.period}</td>
                <td className="px-4 py-3">{slot.fixedRate}</td>
                <td className="px-4 py-3">{slot.perUnitRate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
});

AddTariff.displayName = 'AddTariff';

export default AddTariff;