import React, { useContext } from 'react';
import FloatingSelect from '../../components/inputs/MUI/FloatingSelect';
import FloatInput from '../../components/inputs/MUI/FloatInput';
import { DarkModeContext } from '../../theme/DarkModeContext';
import { TbDeviceLandlinePhone } from 'react-icons/tb';

export const UpdateConnection = ({
  connectionData,
  setConnectionData,
  errors={},
  isEditable,
  isEditableByRole
}) => {
   const { darkMode } = useContext(DarkModeContext);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setConnectionData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div
          className={`mt-4 p-6 shadow space-y-6 transition-colors duration-300 ${
            darkMode ? 'bg-gradient-to-br from-blue-950 to-blue-800 text-white' : 'bg-white t-1'
          }`}
        >
          <div className="flex items-center gap-2 t-1">
           <div className={`p-2 rounded-lg ${darkMode ? 'bg-blue-800' : 'bg-green-100'}`}>
            <TbDeviceLandlinePhone size={22} className={darkMode ? 'text-blue-200' : 'text-green-600'} />
          </div>
            <h2 className="font-bold text-black text-lg">Connection Detail</h2>
          </div>
    
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <FloatingSelect
          label="SIM Card Type"
          name="simCardType"
          value={connectionData.simCardType || ''}
          onChange={handleChange}
          options={['2G', '3G', '4G', '5G', 'NB-IoT', 'eSIM']}
          error={!!errors.simCardType}
          helperText={errors.simCardType}
        disabled={!(isEditable && isEditableByRole)}
        />

        <FloatInput
          label="Mobile Number"
          name="mobileNumber"
          value={connectionData.mobileNumber || ''}
          onChange={handleChange}
          error={!!errors.mobileNumber}
          helperText={errors.mobileNumber}
            disabled={!(isEditable && isEditableByRole)}
        />

        <FloatInput
          label="SIM Card Number"
          name="simCardNumber"
          value={connectionData.simCardNumber || ''}
          onChange={handleChange}
          error={!!errors.simCardNumber}
          helperText={errors.simCardNumber}
            disabled={!(isEditable && isEditableByRole)}
        />

        <FloatInput
          label="SIM Card Provider"
          name="simCardProvider"
          value={connectionData.simCardProvider || ''}
          onChange={handleChange}
          error={!!errors.simCardProvider}
          helperText={errors.simCardProvider}
            disabled={!(isEditable && isEditableByRole)}
        />

        <FloatInput
          label="SIM Card Payee"
          name="simCardPayee"
          value={connectionData.simCardPayee || ''}
          onChange={handleChange}
          error={!!errors.simCardPayee}
          helperText={errors.simCardPayee}
            disabled={!(isEditable && isEditableByRole)}
        />

        <FloatInput
          label="SIM Card Owner"
          name="simCardOwner"
          value={connectionData.simCardOwner || ''}
          onChange={handleChange}
          error={!!errors.simCardOwner}
          helperText={errors.simCardOwner}
            disabled={!(isEditable && isEditableByRole)}
        />
      </div>
    </div>
  );
};
