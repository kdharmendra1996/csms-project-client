// import React, { Fragment, useContext, useEffect, useState } from 'react'
// import { useDispatch, useSelector } from 'react-redux';
// import { useParams } from 'react-router-dom';
// import { FaBuilding } from 'react-icons/fa6';
// import { DarkModeContext } from '../../../theme/DarkModeContext';

// const updateChargerStationinfo = () => {
//   const { darkMode } = useContext(DarkModeContext);
//  const dispatch = useDispatch();
//   const { id,name} = useParams();
//     const { bundles } = useSelector((state) => state.stations);
   
//      const { userInfo } = useSelector((state) => state.user);
   
//      const userRoles = userInfo?.jwtRoles || [];
//      const isEditableByRole = userRoles.includes("SUPER_ADMIN") || userRoles.includes("ADMIN");

//      const [isEditable, setIsEditable] = useState(false);
  
// useEffect(() => {
//   dispatch(fetchAllChargerBundlesByLocation(name, id));
// }, [dispatch, name, id]);


//   return (
//     <Fragment>
//       <div className="relative min-h-screen overflow-hidden">
//         {!darkMode && <div className="triangle-half absolute inset-0 z-0" />}
//         <div
//           className={`relative z-10 transition-colors duration-300 p-4 md:p-6 lg:p-8 ${
//             darkMode
//               ? "bg-gradient-to-br from-blue-950 to-blue-700 text-white"
//               : ""
//           }`}
//         >
         

//           <Breadcrumb
//             paths={[
//               { label: "Dashboard", to: "/dashboard" },
//               { label: "Locations", to: "/dashboard/locations" },
//               { label: name|| "Update" },
//             ]}
//           />

//           <div className="mt-8">
//            <div className="flex justify-between mb-6">
//              <div className="flex items-center gap-2">
//               <FaBuilding size={18} />
//               <h3 className="text-lg t-1 font-semibold">Manage Your Location Information</h3>
//             </div>

//               {isEditableByRole && !isEditable && (
//         <div className="flex justify-center gap-4">
//           <EditButton type="button" color="success" onClick={() => setIsEditable(true)}>
//             Edit Location
//           </EditButton>
//         </div>
//       )}
//            </div>

//             <div className="relative py-10 px-6 md:px-12 bg-green-600 overflow-hidden rounded-0">
//               {/* Background Clip */}
//               <div
//                 className="absolute inset-0 bg-gray-100 clip-path-custom"
//                 aria-hidden="true"
//               ></div>

//               {/* Tabs */}
//               <div className="relative mt-2 mb-4 gap-6 flex justify-start text-xs font-semibold">
//                 <button
//                   onClick={() => setActiveTab("organisation")}
//                   className={`p-3 rounded-full shadow-md ${
//                     activeTab === "organisation"
//                       ? "bg-green-100 text-green-600"
//                       : "bg-white hover:bg-green-50 hover:text-green-300"
//                   }`}
//                 >
//                   Information
//                 </button>

//                 <button
//                   onClick={() => setActiveTab("chargePoint")}
//                   className={`p-3 rounded-full shadow-md ${
//                     activeTab === "chargePoint"
//                       ? "bg-green-100 text-green-600"
//                       : "bg-white hover:bg-green-50 hover:text-green-300"
//                   }`}
//                 >
//                   Charge Points
//                 </button>
//               </div>

//               {/* Content */}
//               {activeTab === "organisation" ? (
//                 <UpdateLocation locationId={id} isEditable={isEditable} setIsEditable={setIsEditable} isEditableByRole={isEditableByRole} />
//               ) : (
//                 <LocationCharge organisation={bundles}/>
//               )}

//               {/* Info Icon */}
             
//             </div>
//           </div>
//         </div>
//       </div>
//     </Fragment>
//   );
// };

// export default updateChargerStationinfo;