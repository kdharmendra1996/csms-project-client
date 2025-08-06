

import React, { useContext, useState, useEffect, useMemo, forwardRef, useImperativeHandle } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { MdEvStation } from 'react-icons/md';
import { Controller } from 'react-hook-form';
import useFetchChargeModelStation from '../../../services/useFetchChargeModelStation';
import FloatingSelect from '../../../components/inputs/MUI/FloatingSelect';
import { getModelInfo } from '../../../hooks/chargeStationModelSlice';
import { DarkModeContext } from '../../../theme/DarkModeContext';



const AddChargeModel = forwardRef(({ control, errors, setValue, getValues, trigger }, ref) => {
  const { darkMode } = useContext(DarkModeContext);
  const dispatch = useDispatch();
  const { userInfo } = useSelector((state) => state.user);
  const { models: csm = [], modelInfoList = [], loading, error } = useSelector(
  (state) => state.chargeStationModel
);


  const [selectedModelId, setSelectedModelId] = useState('');

  // Expose method for parent validation
  useImperativeHandle(ref, () => ({
    validateAndGetData: async () => {
      const isValid = await trigger(['chargeModel']);
      return isValid ? getValues() : null;
    },
  }));

  console.log("Modal",selectedModelId)

  // Fetch models on mount
  useFetchChargeModelStation({ userInfo, pageNumber: 0, pageSize: 10 });

  // Prepare options
  const modelOptions = useMemo(() => {
    return csm
      .filter((item) => item?.uniqueCode)
      .map((item) => ({
        label: item.uniqueCode,
        value: item.uniqueCode,
        modelId: item.modelId,
      }));
  }, [csm]);

  // Fetch model info
  useEffect(() => {
    if (selectedModelId) {
      dispatch(getModelInfo(selectedModelId));
    }
  }, [dispatch, selectedModelId]);

  const tableColumns = [
    { key: 'vendor', label: 'Vendor' },
    { key: 'name', label: 'Model Name' },
    { key: 'series', label: 'Model Series' },
    { key: 'connectorType', label: 'Model Type' },
    { key: 'powerKW', label: 'Model Power' },
    { key: 'guns', label: 'Num of Guns' },
    { key: 'suitableEVs', label: 'Suitable EVs' },
  ];

  return (
    <div
      className={`mt-4 p-6 rounded-lg shadow space-y-6 transition-colors duration-300 ${
        darkMode
          ? 'bg-gradient-to-br from-blue-950 to-blue-800 text-white'
          : 'bg-white text-gray-900 border border-gray-200'
      }`}
    >
      {/* Header */}
      <div className="flex items-center gap-2">
        <div className={`p-2 rounded-lg ${darkMode ? 'bg-blue-800' : 'bg-green-50'}`}>
<MdEvStation size={25} className="text-green-600" />
        </div>
        
        <h2 className="font-semibold text-lg">Charger Model</h2>
      </div>

      {/* Model Dropdown */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Controller
          name="chargeModel"
          control={control}
          defaultValue=""
          render={({ field }) => (
            <FloatingSelect
              label="Charger Model"
              {...field}
              onChange={(e) => {
                const selectedValue = e.target.value;
                const selectedModel = modelOptions.find(
                  (opt) => opt.value === selectedValue
                );

                field.onChange(selectedValue);
                setSelectedModelId(selectedModel?.modelId || '');
              }}
              options={modelOptions}
              variant="standard"
              disabled={loading}
              error={!!errors?.chargeModel}
              helperText={
                errors?.chargeModel?.message ||
                (error ? 'Failed to load models' : '')
              }
            />
          )}
        />
      </div>

      {/* Charger Model Info Table */}
      <div className="mt-4 overflow-x-auto">
        <table className="w-full table-auto border-collapse text-sm">
          <thead
            className={`sticky top-0 z-10 text-xs font-semibold uppercase ${
              darkMode ? 'bg-blue-900 text-gray-300' : 'bg-green-100 text-green-600'
            }`}
          >
            <tr>
              {tableColumns.map((column) => (
                <th
                  key={column.key}
                  className="px-4 py-3 whitespace-nowrap text-left"
                >
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody
            className={`divide-y ${
              darkMode ? 'divide-blue-800 text-white' : 'divide-gray-200 text-gray-800'
            }`}
          >
            {loading && !modelInfoList?.length ? (
              <tr>
                <td colSpan={tableColumns.length} className="px-4 py-6 text-center">
                  <div className="flex justify-center">
                    <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-green-500"></div>
                  </div>
                </td>
              </tr>
            ) : modelInfoList?.length > 0 ? (
              modelInfoList.map((model) => (
                <tr key={model.modelId || model.name}>
                  <td className="px-4 py-3">
                    {model.brandName?.split(' ')[0]?.toUpperCase() || 'N/A'}
                  </td>
                  <td className="px-4 py-3">{model.name || 'N/A'}</td>
                  <td className="px-4 py-3">{model.series || 'N/A'}</td>
                  <td className="px-4 py-3">{model.connectorType || 'N/A'}</td>
                  <td className="px-4 py-3">
                    {model.powerKW ? `${model.powerKW} kW` : 'N/A'}
                  </td>
                  <td className="px-4 py-3">{model.guns || 'N/A'}</td>
                  <td className="px-4 py-3">
                    {Array.isArray(model.suitableEVs) && model.suitableEVs.length > 0 ? (
                      <div className="flex flex-wrap gap-2">
                        {model.suitableEVs.map((ev, idx) => (
                          <span
                            key={idx}
                            className={`text-xs font-medium px-2 py-1 rounded-full ${
                              darkMode
                                ? 'bg-blue-800 text-blue-100 border border-blue-700'
                                : 'bg-green-100 text-green-700 border border-green-200'
                            }`}
                          >
                            {ev}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <span className="text-gray-400 italic">N/A</span>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={tableColumns.length}
                  className="px-4 py-4 text-center italic text-gray-400"
                >
                  {error
                    ? 'Error loading model details. Please try again.'
                    : 'Select a charger model to see details.'}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
});

export default AddChargeModel;
