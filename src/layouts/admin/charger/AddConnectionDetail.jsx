

import React, { forwardRef, useContext, useImperativeHandle } from 'react';
import { Controller } from 'react-hook-form';
import { TbDeviceLandlinePhone } from 'react-icons/tb';
import FloatingSelect from '../../../components/inputs/MUI/FloatingSelect';
import FloatInput from '../../../components/inputs/MUI/FloatInput';
import { DarkModeContext } from '../../../theme/DarkModeContext';

const SIM_CARD_TYPES = ['2G', '3G', '4G', '5G', 'NB-IoT', 'eSIM'];

const AddConnectionDetail = forwardRef(
  ({ control, errors, setValue, getValues, trigger }, ref) => {
    const { darkMode } = useContext(DarkModeContext);

    useImperativeHandle(ref, () => ({
      validateAndGetData: async () => {
        if (typeof trigger !== 'function' || typeof getValues !== 'function') {
          console.error('trigger or getValues is not a function');
          return null;
        }
        const isValid = await trigger(); // 🔥 No need to pass specific fields
        return isValid ? getValues() : null;
      },
      getCurrentValues: () => (typeof getValues === 'function' ? getValues() : {}),
      isValid: () =>
        typeof getValues === 'function'
          ? Object.values(getValues()).every(val => val !== undefined && val !== '')
          : false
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
         
          <h2
            className={`font-semibold text-lg ${
              darkMode ? 'text-white' : 'text-gray-800'
            }`}
          >
            Connection Details
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Controller
            name="simCardType"
            control={control}
            render={({ field }) => (
              <FloatingSelect
                {...field}
                label="SIM Card Type"
                options={SIM_CARD_TYPES.map(type => ({
                  label: type,
                  value: type
                }))}
                value={field.value ?? ''}
                error={!!errors?.simCardType}
                helperText={errors?.simCardType?.message}
                variant="standard"
              />
            )}
          />

          <Controller
            name="mobileNumber"
            control={control}
            render={({ field }) => (
              <FloatInput
                {...field}
                label="Mobile Number"
                type="tel"
                value={field.value ?? ''}
                error={!!errors?.mobileNumber}
                helperText={errors?.mobileNumber?.message}
              />
            )}
          />

          <Controller
            name="simCardNumber"
            control={control}
            render={({ field }) => (
              <FloatInput
                {...field}
                label="SIM Card Number"
                value={field.value ?? ''}
                error={!!errors?.simCardNumber}
                helperText={errors?.simCardNumber?.message}
              />
            )}
          />

          <Controller
            name="simCardProvider"
            control={control}
            render={({ field }) => (
              <FloatInput
                {...field}
                label="SIM Card Provider"
                value={field.value ?? ''}
                error={!!errors?.simCardProvider}
                helperText={errors?.simCardProvider?.message}
              />
            )}
          />

          <Controller
            name="simCardPayee"
            control={control}
            render={({ field }) => (
              <FloatInput
                {...field}
                label="SIM Card Payee"
                value={field.value ?? ''}
                error={!!errors?.simCardPayee}
                helperText={errors?.simCardPayee?.message}
              />
            )}
          />

          <Controller
            name="simCardOwner"
            control={control}
            render={({ field }) => (
              <FloatInput
                {...field}
                label="SIM Card Owner"
                value={field.value ?? ''}
                error={!!errors?.simCardOwner}
                helperText={errors?.simCardOwner?.message}
              />
            )}
          />
        </div>
      </div>
    );
  }
);

AddConnectionDetail.displayName = 'AddConnectionDetail';
export default AddConnectionDetail;
