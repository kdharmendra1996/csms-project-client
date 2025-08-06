// import React, { useContext, useEffect, useState } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { DarkModeContext } from '../theme/DarkModeContext';
// import { MdEvStation } from 'react-icons/md';
// import { FaRegAddressCard, FaUserFriends } from 'react-icons/fa';
// import { GoDotFill } from 'react-icons/go';
// import { BsEvStationFill } from 'react-icons/bs';
// import TariffInfo from './TariffInfo';
// import Accordion from './Accordion/Accordion';
// import { fetchChargerByLocationAndId, updateChargerBundle } from '../hooks/chargerThunkd';
// import { getModelInfo } from '../hooks/chargeStationModelSlice';
// import { toast } from 'react-toastify';
// import CustomButton from './CustomButton';
// import UpdateFloatingSelectBox from './inputs/UpdateFloatingSelectBox';
// import UpdateFloatingInputBox from './inputs/UpdateFloatingInputBox';
// import { fetchConnectionById } from '../hooks/connectionActions';
// import { UpdateConnection } from '../pages/charger/UpdateConnection';

// import * as yup from 'yup';
// import UpdateCpoInformation from '../layouts/admin/charger/UpdateCpoInfo';
// import ConnectorsTable from './ConnectorsTable';


// const connectionSchema = yup.object().shape({
//   simCardType: yup.string().required('SIM Card Type is required'),
//   mobileNumber: yup.string().matches(/^\d{10,15}$/, 'Mobile number must be 10 to 15 digits').required(),
//   simCardNumber: yup.string().matches(/^\d{10,20}$/, 'SIM Card Number must be 10 to 20 digits').required(),
//   simCardProvider: yup.string().required('SIM Card Provider is required'),
//   simCardPayee: yup.string().required('SIM Card Payee is required'),
//   simCardOwner: yup.string().required('SIM Card Owner is required'),
// });

// const ChargePointForm = ({ id, locId, isEditable, setIsEditable }) => {
 
//   const dispatch = useDispatch();
//   const { darkMode } = useContext(DarkModeContext);
//   const [formData, setFormData] = useState({});
//   const [originalData, setOriginalData] = useState({});
//   const [isAddressAccordionOpen, setIsAddressAccordionOpen] = useState(false);
// const [connectionErrors, setConnectionErrors] = useState({});
// const [connectionData, setConnectionData] = useState({});

//   const { charger, loading } = useSelector((state) => state.chargers);
//   const { connection} = useSelector((state) => state.connection);
//    console.log("connection data",id,'locationId',locId)
//   const { modelInfoList } = useSelector((state) => state.chargeStationModel);
//   const { userInfo } = useSelector((state) => state.user);

//   const userRoles = userInfo?.jwtRoles || [];
//   const isEditableByRole = userRoles.includes("SUPER_ADMIN") || userRoles.includes("ADMIN");
//   const isVendor = userRoles.includes("VENDOR")
//   useEffect(() => {
//     if (locId && id) dispatch(fetchChargerByLocationAndId(locId, id));
//   }, [dispatch, locId, id]);

//     useEffect(() => {
//     if (id) dispatch(fetchConnectionById(id));
//   }, [dispatch,id]);

//   useEffect(() => {
//   if (connection) {
//     setConnectionData(connection);
//   }
// }, [connection]);


//   useEffect(() => {
//     if (charger) {
//       setFormData(charger);
//       setOriginalData(charger);
//     }
//   }, [charger]);

//   useEffect(() => {
//     if (charger?.chargeModel) {
//       dispatch(getModelInfo(charger.chargeModel));
//     }
//   }, [dispatch, charger?.chargeModel]);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleCancelButton = () => {
//     setFormData(originalData);
//     toast.info("Form changes discarded");
//   };

// const handleSubmit = async () => {
//   try {
//     await connectionSchema.validate(connectionData, { abortEarly: false });
//     setConnectionErrors({}); // clear errors

//     const payload = {
//       charger: formData,
//       connection: {
//         ...connectionData,
//         chargeBoxId: formData.chargeBoxId,
//         locationId: formData.locationId,
//       },
//     };

//     await dispatch(updateChargerBundle(formData.locationId, formData.chargeBoxId, payload)).unwrap();
//     toast.success("Charger and connection updated successfully");
//   } catch (err) {
//     if (err.name === 'ValidationError') {
//       const errors = {};
//       err.inner.forEach(e => {
//         errors[e.path] = e.message;
//       });
//       setConnectionErrors(errors);
//       toast.error("Please correct the highlighted connection fields");
//     } else {
//       toast.error(err.message || "Update failed");
//     }
//   }
// };




//   const renderInput = (label, name) => (
//     <UpdateFloatingInputBox
//       label={label}
//       name={name}
//       value={formData[name]}
//       onChange={handleChange}
//       disabled={!(isEditable && isEditableByRole)}
//     />
//   );

//   const renderSelect = (label, name, options) => (
//     <UpdateFloatingSelectBox
//       label={label}
//       name={name}
//       value={formData[name]}
//       onChange={handleChange}
//       options={options}
//       disabled={!(isEditable && isEditableByRole)}
//     />
//   );

//   return (
//     <form className="relative" onSubmit={(e) => { e.preventDefault(); handleSubmit(); }}>
//       {/* Header */}
//       <div className="flex justify-between mb-4 mt-2">
//         <div className="flex items-center font-semibold gap-2">
//           <BsEvStationFill size={25} />
//           <h2 className="text-black text-sm">Charging Station Information</h2>
//           <GoDotFill size={25} />
//           <span className="text-black text-sm"> ({formData?.status || 'Unknown'})</span>
//         </div>
//         <div className="text-black font-semibold text-sm">
//           Online since {formData?.activationDate || 'N/A'}
//         </div>
//       </div>

//       {/* General Info */}
//      <div
//   className={`grid grid-cols-1 md:grid-cols-3 p-6 rounded-0 shadow space-y-6 gap-6 ${
//     darkMode
//       ? "bg-gradient-to-br from-blue-950 to-blue-700 text-gray-200"
//       : "bg-white text-black"
//   }`}
// >
//         {renderInput('Org Name', 'organisation')}
//         {renderInput('Location Name', 'locationName')}
//         {renderInput('Charger ID', 'chargeBoXId')}
//         {renderInput('Charge Point Name', 'chargePoint')}
//         {renderInput('Charge Serial Number', 'chargeSerialNumber')}
//         {renderInput('Controller', 'controller')}
//         {renderInput('Controller Serial Number', 'controllerSerialNumber')}
//         {renderInput('Firmware Version', 'firmwareVersion')}
//         {renderInput('Site Survey Number', 'siteSurveyNumber')}
//         {renderInput('Site Survey Date', 'siteSurveyDate')}
//         {renderInput('Warranty Start Date', 'warrantyStartDate')}
//         {renderInput('Warranty Period (months)', 'warrantyPeriod')}
//         {renderSelect('Registration Status', 'registrationStatus', ['Active', 'Inactive', 'Pending'])}
//         {renderInput('Security Profile', 'securityProfile')}
//         {renderSelect('Business Model', 'businessModel', ['Capex', 'Opex'])}
//         {renderSelect('Vendor', 'vendor', ['Udit Organisation Pvt.ltd'])}
//       </div>

// <UpdateConnection
//   connectionData={connectionData}
//   setConnectionData={setConnectionData}
//   errors={connectionErrors}
//   isEditable={isEditable}
//   isEditableByRole={isEditableByRole}
// />


//       {/* Charge Model */}
//        <div
//       className={`mt-4 p-6 shadow space-y-6 transition-colors duration-300 ${
//         darkMode ? 'bg-gradient-to-br from-blue-950 to-blue-800 text-white' : 'bg-white t-1'
//       }`}
//     >
//         <div className="flex items-center gap-2 t-1">
//           <MdEvStation size={25} />
//           <h2 className="font-semibold">Charge Model</h2>
//         </div>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//           {renderInput('Charge Model', 'chargeModel')}
//         </div>
//         <div className="mt-2">
//           <table className="w-full table-auto border-collapse text-sm">
//             <thead className={`sticky top-0 z-10 text-[10px] font-semibold uppercase ${darkMode ? 'bg-blue-900 text-gray-300' : 'bg-green-100'}`}>
//               <tr>
//                 {['vendor', 'model name', 'model series', 'model type', 'model power', 'num of guns', 'suitable evs'].map((col, idx) => (
//                   <th key={idx} className="px-4 py-2 whitespace-nowrap">{col}</th>
//                 ))}
//               </tr>
//             </thead>
//             <tbody className={`text-[11px] ${darkMode ? 'text-white' : 'text-gray-800'}`}>
//               {modelInfoList?.length > 0 ? (
//                 modelInfoList.map((model, index) => (
//                   <tr key={index} className="border-t">
//                     <td className="px-4 py-2">
//                     {(model.brandName?.split(' ')[0]?.toUpperCase()) || 'N/A'}
//                   </td>
//                     <td className="px-4 py-2">{model.name || 'N/A'}</td>
//                     <td className="px-4 py-2">{model.series || 'N/A'}</td>
//                     <td className="px-4 py-2">{model.connectorType || 'N/A'}</td>
//                     <td className="px-4 py-2">{model.powerKW || 'N/A'}</td>
//                     <td className="px-4 py-2">{model.guns || 'N/A'}</td>
//                        <td className="px-4 py-2">
//   {Array.isArray(model.suitableEVs) && model.suitableEVs.length > 0 ? (
//     <div className="flex flex-wrap gap-2">
//       {model.suitableEVs.map((ev, index) => (
//         <span
//           key={index}
//           className="bg-green-100 text-green-600 text-[9px] font-medium px-3 py-1 rounded-full shadow-sm border border-green-200"
//         >
//           {ev}
//         </span>
//       ))}
//     </div>
//   ) : (
//     <span className="text-gray-400 italic">N/A</span>
//   )}
// </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan={7} className="px-4 py-4 text-center italic text-gray-400">No records found</td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* CPO Info */}
//       {!isVendor && (
//         <div
//       className={`mt-4 p-6 shadow space-y-6 transition-colors duration-300 ${
//         darkMode ? 'bg-gradient-to-br from-blue-950 to-blue-800 text-white' : 'bg-white t-1'
//       }`}
//     >
//         <div className="flex items-center gap-2 t-1">
//           <FaUserFriends size={25} />
//           <h2 className="t-1 font-semibold">CPO Information</h2>
//         </div>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//           {renderInput('Organisation Name', 'organisation')}
//         </div>
//       </div>
//       )}
//  {/* CPO Info */}
//  {!isVendor && (
//   <UpdateCpoInformation
//   formData={formData}
//   setFormData={setFormData}
//   isEditable={isEditable}
//   isEditableByRole={isEditableByRole}
// />

//  ) }

// <ConnectorsTable chargeBoxId={id}/>

//       {/* Tariff Info */}
//       {!isVendor && ( <TariffInfo org={formData} /> )}

//       {/* Address */}
//       <Accordion
//         isOpen={isAddressAccordionOpen}
//         toggle={() => setIsAddressAccordionOpen(!isAddressAccordionOpen)}
//         icon={<FaRegAddressCard size={16} />}
//         title="Address"
//       >
//         <div className="mt-3 space-y-6">
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//             {renderInput('Address Line 1', 'addressLine1')}
//             {renderInput('Address Line 2', 'addressLine2')}
//             {renderInput('Landmark', 'landmark')}
//             {renderInput('City', 'city')}
//             {renderInput('State', 'state')}
//             {renderInput('Pin/Zip Code', 'pinCode')}
//             {renderInput('Country', 'country')}
//             {renderInput('What3Words', 'what3Words')}
//           </div>
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//             {renderInput('Latitude', 'latitude')}
//             {renderInput('Longitude', 'longitude')}
//           </div>
//         </div>
//       </Accordion>

//       {/* Buttons */}
//       {isEditableByRole && isEditable && (
//         <div className="flex justify-end gap-4 mt-6">
//           <CustomButton type="submit" color="success" disabled={loading} className="min-w-[120px]">
//             {loading ? 'Updating...' : 'Update'}
//           </CustomButton>
//           <CustomButton type="button" color="warning" onClick={handleCancelButton} className="min-w-[120px]">
//             Cancel
//           </CustomButton>
//         </div>
//       )}
//     </form>
//   );
// };

// export default ChargePointForm;


import React, { useContext, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { DarkModeContext } from '../theme/DarkModeContext';
import { MdEvStation } from 'react-icons/md';
import { FaRegAddressCard, FaUserFriends } from 'react-icons/fa';
import { GoDotFill } from 'react-icons/go';
import { BsEvStationFill } from 'react-icons/bs';
import TariffInfo from './TariffInfo';
import Accordion from './Accordion/Accordion';
import { fetchChargerByLocationAndId, updateChargerBundle } from '../hooks/chargerThunkd';
import { getModelInfo } from '../hooks/chargeStationModelSlice';
import { toast } from 'react-toastify';
import CustomButton from './CustomButton';
import UpdateFloatingSelectBox from './inputs/UpdateFloatingSelectBox';
import UpdateFloatingInputBox from './inputs/UpdateFloatingInputBox';
import { fetchConnectionById } from '../hooks/connectionActions';
import { UpdateConnection } from '../pages/charger/UpdateConnection';
import { motion } from 'framer-motion';
import * as yup from 'yup';
import UpdateCpoInformation from '../layouts/admin/charger/UpdateCpoInfo';
import ConnectorsTable from './ConnectorsTable';
import { FiDatabase, FiInfo, FiLoader } from 'react-icons/fi';


const connectionSchema = yup.object().shape({
  simCardType: yup.string().required('SIM Card Type is required'),
  mobileNumber: yup.string().matches(/^\d{10,15}$/, 'Mobile number must be 10 to 15 digits').required(),
  simCardNumber: yup.string().matches(/^\d{10,20}$/, 'SIM Card Number must be 10 to 20 digits').required(),
  simCardProvider: yup.string().required('SIM Card Provider is required'),
  simCardPayee: yup.string().required('SIM Card Payee is required'),
  simCardOwner: yup.string().required('SIM Card Owner is required'),
});

const ChargePointForm = ({ id, locId, isEditable, setIsEditable }) => {
 
  const dispatch = useDispatch();
  const { darkMode } = useContext(DarkModeContext);
  const [formData, setFormData] = useState({});
  const [originalData, setOriginalData] = useState({});
  const [isAddressAccordionOpen, setIsAddressAccordionOpen] = useState(false);
const [connectionErrors, setConnectionErrors] = useState({});
const [connectionData, setConnectionData] = useState({});

  const { charger, loading } = useSelector((state) => state.chargers);
  const { connection} = useSelector((state) => state.connection);
   console.log("connection data",id,'locationId',locId)
  const { modelInfoList } = useSelector((state) => state.chargeStationModel);
  const { userInfo } = useSelector((state) => state.user);

  const userRoles = userInfo?.jwtRoles || [];
  const isEditableByRole = userRoles.includes("SUPER_ADMIN") || userRoles.includes("ADMIN");
  const isVendor = userRoles.includes("VENDOR")
  useEffect(() => {
    if (locId && id) dispatch(fetchChargerByLocationAndId(locId, id));
  }, [dispatch, locId, id]);

    useEffect(() => {
    if (id) dispatch(fetchConnectionById(id));
  }, [dispatch,id]);

  useEffect(() => {
  if (connection) {
    setConnectionData(connection);
  }
}, [connection]);


  useEffect(() => {
    if (charger) {
      setFormData(charger);
      setOriginalData(charger);
    }
  }, [charger]);

  useEffect(() => {
    if (charger?.chargeModel) {
      dispatch(getModelInfo(charger.chargeModel));
    }
  }, [dispatch, charger?.chargeModel]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCancelButton = () => {
    setFormData(originalData);
    toast.info("Form changes discarded");
  };

const handleSubmit = async () => {
  try {
    await connectionSchema.validate(connectionData, { abortEarly: false });
    setConnectionErrors({}); // clear errors

    const payload = {
      charger: formData,
      connection: {
        ...connectionData,
        chargeBoxId: formData.chargeBoxId,
        locationId: formData.locationId,
      },
    };

    await dispatch(updateChargerBundle(formData.locationId, formData.chargeBoxId, payload)).unwrap();
    toast.success("Charger and connection updated successfully");
  } catch (err) {
    if (err.name === 'ValidationError') {
      const errors = {};
      err.inner.forEach(e => {
        errors[e.path] = e.message;
      });
      setConnectionErrors(errors);
      toast.error("Please correct the highlighted connection fields");
    } else {
      toast.error(err.message || "Update failed");
    }
  }
};




  const renderInput = (label, name) => (
    <UpdateFloatingInputBox
      label={label}
      name={name}
      value={formData[name]}
      onChange={handleChange}
      disabled={!(isEditable && isEditableByRole)}
    />
  );

  const renderSelect = (label, name, options) => (
    <UpdateFloatingSelectBox
      label={label}
      name={name}
      value={formData[name]}
      onChange={handleChange}
      options={options}
      disabled={!(isEditable && isEditableByRole)}
    />
  );

 return (
  <form 
    className="relative space-y-6" 
    onSubmit={(e) => { e.preventDefault(); handleSubmit(); }}
  >
    {/* Header Section */}
    <div className={`flex flex-col md:flex-row justify-between items-start md:items-center p-6 rounded-lg shadow-md ${
      darkMode 
        ? 'bg-gradient-to-r from-blue-900 to-blue-800 text-white' 
        : 'bg-white text-gray-900 border border-gray-200'
    }`}>
      <div className="flex items-center gap-3 mb-3 md:mb-0">
        <div className={`p-2 rounded-lg ${darkMode ? 'bg-blue-800' : 'bg-green-50'}`}>
          <BsEvStationFill size={24} className="text-green-600" />
        </div>
        <div>
          <h2 className="text-lg font-bold">Charging Station Information</h2>
          <div className="flex items-center gap-2 mt-1">
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
              formData?.status === 'Active' 
                ? darkMode 
                  ? 'bg-green-900 text-green-200' 
                  : 'bg-green-100 text-green-700'
                : darkMode 
                  ? 'bg-gray-700 text-gray-300' 
                  : 'bg-gray-100 text-gray-700'
            }`}>
              {formData?.status || 'Unknown'}
            </span>
            <GoDotFill size={12} className={formData?.status === 'Active' ? 'text-green-600' : 'text-gray-400'} />
          </div>
        </div>
      </div>
      <div className={`px-3 py-2 rounded-lg ${darkMode ? 'bg-blue-800' : 'bg-gray-50'}`}>
        <p className="text-sm font-medium">
          <span className={darkMode ? 'text-blue-200' : 'text-gray-600'}>Online since: </span>
          <span className="font-semibold">{formData?.activationDate || 'N/A'}</span>
        </p>
      </div>
    </div>

    {/* General Information Section */}
    <div className={`p-6 rounded-lg shadow-md ${
      darkMode 
        ? 'bg-gradient-to-br from-blue-900 to-blue-800 text-white' 
        : 'bg-white text-gray-900 border border-gray-200'
    }`}>
      <div className="flex items-center gap-3 mb-6">
        <div className={`p-2 rounded-lg ${darkMode ? 'bg-blue-800' : 'bg-green-100'}`}>
          <FiInfo size={20} className={darkMode ? 'text-blue-200' : 'text-green-600'} />
        </div>
        <h3 className="text-lg font-semibold">General Information</h3>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {renderInput('Org Name', 'organisation')}
        {renderInput('Location Name', 'locationName')}
        {renderInput('Charger ID', 'chargeBoXId')}
        {renderInput('Charge Point Name', 'chargePoint')}
        {renderInput('Charge Serial Number', 'chargeSerialNumber')}
        {renderInput('Controller', 'controller')}
        {renderInput('Controller Serial Number', 'controllerSerialNumber')}
        {renderInput('Firmware Version', 'firmwareVersion')}
        {renderInput('Site Survey Number', 'siteSurveyNumber')}
        {renderInput('Site Survey Date', 'siteSurveyDate')}
        {renderInput('Warranty Start Date', 'warrantyStartDate')}
        {renderInput('Warranty Period (months)', 'warrantyPeriod')}
        {renderSelect('Registration Status', 'registrationStatus', ['Active', 'Inactive', 'Pending'])}
        {renderInput('Security Profile', 'securityProfile')}
        {renderSelect('Business Model', 'businessModel', ['Capex', 'Opex'])}
        {renderSelect('Vendor', 'vendor', ['Udit Organisation Pvt.ltd'])}
      </div>
    </div>

    {/* Connection Information */}
    <UpdateConnection
      connectionData={connectionData}
      setConnectionData={setConnectionData}
      errors={connectionErrors}
      isEditable={isEditable}
      isEditableByRole={isEditableByRole}
      darkMode={darkMode}
    />

    {/* Charge Model Section */}
    <div className={`p-6 rounded-xl shadow-md ${
      darkMode 
        ? 'bg-gradient-to-br from-blue-900 to-blue-800 text-white' 
        : 'bg-white text-gray-900 border border-gray-200'
    }`}>
      <div className="flex items-center gap-3 mb-6">
        <div className={`p-2 rounded-lg ${darkMode ? 'bg-blue-800' : 'bg-green-100'}`}>
          <MdEvStation size={20} className={darkMode ? 'text-blue-200' : 'text-green-600'} />
        </div>
        <h3 className="text-lg font-semibold">Charge Model</h3>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        {renderInput('Charge Model', 'chargeModel')}
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full table-auto border-collapse">
          <thead className={`sticky top-0 z-10 text-xs font-semibold uppercase ${
            darkMode 
              ? 'bg-blue-800 text-blue-100' 
              : 'bg-green-100 text-green-600'
          }`}>
            <tr>
              {['Vendor', 'Model Name', 'Model Series', 'Model Type', 'Model Power', 'Num of Guns', 'Suitable EVs'].map((col, idx) => (
                <th key={idx} className="px-4 py-3 whitespace-nowrap text-left">{col}</th>
              ))}
            </tr>
          </thead>
          <tbody className={`divide-y ${
            darkMode 
              ? 'divide-blue-700 text-blue-50' 
              : 'divide-gray-200 text-gray-700'
          }`}>
            {modelInfoList?.length > 0 ? (
              modelInfoList.map((model, index) => (
                <tr key={index} className={`transition-colors ${
                  darkMode 
                    ? 'hover:bg-blue-800/50' 
                    : 'hover:bg-gray-50'
                }`}>
                  <td className="px-4 py-3 font-medium">
                    {(model.brandName?.split(' ')[0]?.toUpperCase()) || 'N/A'}
                  </td>
                  <td className="px-4 py-3">{model.name || 'N/A'}</td>
                  <td className="px-4 py-3">{model.series || 'N/A'}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded-md text-xs ${
                      darkMode 
                        ? 'bg-blue-700 text-blue-100' 
                        : 'bg-gray-100 text-gray-700'
                    }`}>
                      {model.connectorType || 'N/A'}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-medium">
                    {model.powerKW ? `${model.powerKW} kW` : 'N/A'}
                  </td>
                  <td className="px-4 py-3">{model.guns || 'N/A'}</td>
                  <td className="px-4 py-3">
                    {Array.isArray(model.suitableEVs) && model.suitableEVs.length > 0 ? (
                      <div className="flex flex-wrap gap-2">
                        {model.suitableEVs.map((ev, index) => (
                          <span
                            key={index}
                            className={`px-2 py-1 rounded-full text-xs font-medium ${
                              darkMode 
                                ? 'bg-blue-700 text-blue-100' 
                                : 'bg-green-100 text-green-700'
                            }`}
                          >
                            {ev}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <span className={`italic ${
                        darkMode 
                          ? 'text-blue-300' 
                          : 'text-gray-500'
                      }`}>N/A</span>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={7} className="px-4 py-6 text-center">
                  <div className={`flex flex-col items-center justify-center ${
                    darkMode 
                      ? 'text-blue-300' 
                      : 'text-gray-500'
                  }`}>
                    <FiDatabase size={32} className="mb-2 opacity-50" />
                    <p>No model information available</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>

    {/* CPO Information */}
    {!isVendor && (
      <UpdateCpoInformation
        formData={formData}
        setFormData={setFormData}
        isEditable={isEditable}
        isEditableByRole={isEditableByRole}
        darkMode={darkMode}
      />
    )}

    {/* Connectors Table */}
    <ConnectorsTable chargeBoxId={id} />

    {/* Tariff Information */}
    {!isVendor && <TariffInfo org={formData} darkMode={darkMode} />}

    {/* Address Section */}
    <Accordion
      isOpen={isAddressAccordionOpen}
      toggle={() => setIsAddressAccordionOpen(!isAddressAccordionOpen)}
      icon={<FaRegAddressCard size={18} />}
      title="Address Information"
      darkMode={darkMode}
    >
      <div className="mt-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {renderInput('Address Line 1', 'addressLine1')}
          {renderInput('Address Line 2', 'addressLine2')}
          {renderInput('Landmark', 'landmark')}
          {renderInput('City', 'city')}
          {renderInput('State', 'state')}
          {renderInput('Pin/Zip Code', 'pinCode')}
          {renderInput('Country', 'country')}
          {renderInput('What3Words', 'what3Words')}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {renderInput('Latitude', 'latitude')}
          {renderInput('Longitude', 'longitude')}
        </div>
      </div>
    </Accordion>

    {/* Action Buttons */}
      {/* Buttons */}
      {isEditableByRole && isEditable && (
        <div className="flex justify-end gap-4 mt-6">
          <CustomButton type="submit" color="success" disabled={loading} className="min-w-[120px]">
            {loading ? 'Updating...' : 'Update'}
          </CustomButton>
          <CustomButton type="button" color="warning" onClick={handleCancelButton} className="min-w-[120px]">
            Cancel
          </CustomButton>
        </div>
      )}
  </form>
);
};

export default ChargePointForm;


