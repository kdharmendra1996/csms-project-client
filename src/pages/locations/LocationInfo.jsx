import React, { Fragment, useContext, useEffect, useState } from 'react';
import { DarkModeContext } from '../../theme/DarkModeContext';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import Breadcrumb from '../../components/Breadcrumb';
import UpdateLocation from './UpdateLocation';
import LocationCharge from '../../tables/LocationChargeList';
import EditButton from '../../components/EditButton';
import { MdLocationOn } from 'react-icons/md';
import PageSectionHeader from '../../components/PageSectionHeader';


const LocationInfo = () => {
  const { darkMode } = useContext(DarkModeContext);
  const [activeTab, setActiveTab] = useState("organisation");
  const [isEditable, setIsEditable] = useState(false);

 
  const { id, name } = useParams();

  const { userInfo } = useSelector((state) => state.user);

  const userRoles = userInfo?.jwtRoles || [];
  const isEditableByRole = userRoles.includes("SUPER_ADMIN") || userRoles.includes("ADMIN");


  return (
    <Fragment>
      <div className="relative min-h-screen overflow-hidden">
        {!darkMode && <div className="triangle-half absolute inset-0 z-0" />}

        <div
          className={`relative z-10 transition-colors duration-300 p-4 md:p-6 lg:p-8 ${
            darkMode
              ? "bg-gradient-to-br from-blue-950 to-blue-700 text-white"
              : ""
          }`}
        >
         <PageSectionHeader
  paths={[
    { label: 'Dashboard', to: '/dashboard' },
    { label: 'Locations', to: '/dashboard/locations' },
    { label: name || 'Update' },
  ]}
  icon={MdLocationOn}
  title="Manage Your Location Information"
  actions={
    isEditableByRole && (
      !isEditable ? (
        <EditButton type="button" color="success" onClick={() => setIsEditable(true)}>
          Edit Location
        </EditButton>
      ) : (
        <EditButton type="button" color="warning" onClick={() => setIsEditable(false)}>
          Cancel Edit
        </EditButton>
      )
    )
  }
/>


          <div className="mt-8">
           

            <div className="relative py-10 px-6 md:px-12 bg-green-600 overflow-hidden rounded-0">
              {/* Background Clip */}
                <div
  className={`absolute inset-0 clip-path-custom ${
    darkMode ? "bg-blue-800" : "bg-gray-100"
  }`}
  aria-hidden="true"
/>

              {/* Tabs */}
              <div className="relative mt-2 mb-4 gap-6 flex justify-start text-xs font-semibold">
                <button
                  role="tab"
                  aria-selected={activeTab === "organisation"}
                  onClick={() => setActiveTab("organisation")}
                  className={`p-3 rounded-full shadow-md ${
                    activeTab === "organisation"
                      ? "bg-green-100 text-green-600"
                      : "bg-white hover:bg-green-50 hover:text-green-300"
                  }`}
                >
                  Information
                </button>

                <button
                  role="tab"
                  aria-selected={activeTab === "chargePoint"}
                  onClick={() => setActiveTab("chargePoint")}
                  className={`p-3 rounded-full shadow-md ${
                    activeTab === "chargePoint"
                      ? "bg-green-100 text-green-600"
                      : "bg-white hover:bg-green-50 hover:text-green-300"
                  }`}
                >
                  Charge Points
                </button>
              </div>

              {/* Content Switch */}
              <div className="relative z-10">
                {activeTab === "organisation" ? (
                  <UpdateLocation
                    locationId={id}
                    isEditable={isEditable}
                    setIsEditable={setIsEditable}
                    isEditableByRole={isEditableByRole}
                  />
                ) : (
                  <LocationCharge locationId={id} />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Fragment>
  );
};

export default LocationInfo;
