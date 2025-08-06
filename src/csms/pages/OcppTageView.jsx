import React, { useContext, useState } from 'react'
import { DarkModeContext } from '../../theme/DarkModeContext';
import { useSelector } from 'react-redux';
import { TiDocumentText } from "react-icons/ti";
import OcppTageTable from '../tables/OcppTageTable';
import Breadcrumb from '../../components/Breadcrumb';
const OcppTageView = () => {
     const { darkMode } = useContext(DarkModeContext);
  const [isEditable, setIsEditable] = useState(false);

 
//   const { id, name } = useParams();

  const { userInfo } = useSelector((state) => state.user);

  const userRoles = userInfo?.jwtRoles || [];
  const isEditableByRole = userRoles.includes("SUPER_ADMIN") || userRoles.includes("ADMIN");


  return (
   <div className="relative min-h-screen overflow-hidden bg-gray-100">
      {!darkMode && <div className="triangle-half absolute inset-0 z-0" />}

      <div
        className={`relative z-10 transition-colors duration-300 p-4 md:p-6 lg:p-8 ${
          darkMode ? "bg-gradient-to-br from-blue-950 to-blue-700 text-white" : ""
        }`}
      >
        <Breadcrumb
          paths={[
            { label: "Dashboard", to: "/dashboard" },
            { label: "", to: "/dashboard/locations" },
            { label: "All" },
          ]}
        />

        <h2 className={`heading-1 ${darkMode ? "text-white" : "h-green"}`}>
          All OCPP Tags Information
        </h2>

        <section className="w-full mt-4">
          <OcppTageTable />
        </section>
      </div>
    </div>
  )
}

export default OcppTageView