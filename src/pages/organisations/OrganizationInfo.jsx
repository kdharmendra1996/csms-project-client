

import React, { Fragment, useContext, useEffect, useState } from "react";
import { DarkModeContext } from "../../theme/DarkModeContext";
import Breadcrumb from "../../components/Breadcrumb";
import { useParams } from "react-router-dom";
import { FaBuilding } from "react-icons/fa";
import UpdateOrganisation from "./UpdateOrganisation";
import EditButton from "../../components/EditButton";
import { useDispatch, useSelector } from "react-redux";
import OrganizationTabComponent from "../../components/OrganizationTabComponent";
import LocationList from "../../tables/LocationsList";
import { getLocationsByOrgId } from "../../hooks/locationThunks";
import { fetchUsersByOrg } from "../../hooks/userActions";
import OperatorsList from "../../tables/OperatorsList";
import PageSectionHeader from "../../components/PageSectionHeader";

const RateInfoOrg = () => <div>Rate Info Component</div>;

const OrganizationInfo = () => {
  const { darkMode } = useContext(DarkModeContext);
  const dispatch = useDispatch();
  const { name, id } = useParams();

  const { userInfo } = useSelector((state) => state.user);
  const { specficLists } = useSelector((state) => state.location);
  const { users, totalPages, totalElements } = useSelector((state) => state.users);
console.log(specficLists)
  const [isEditable, setIsEditable] = useState(false);
  const [activeTab, setActiveTab] = useState("Organiztion-information");
  const [loading, setLoading] = useState(true);
  const [orgExists, setOrgExists] = useState(true);

  const userRoles = userInfo?.jwtRoles || [];
  const isEditableByRole = userRoles.includes("SUPER_ADMIN") || userRoles.includes("ADMIN");

 useEffect(() => {
  const fetchData = async () => {
    if (!id) {
      setOrgExists(false);
      setLoading(false);
      return;
    }

    try {
      await Promise.all([
        dispatch(getLocationsByOrgId({ orgId: id })).unwrap(),
        dispatch(fetchUsersByOrg(id)).unwrap(),
      ]);
      setOrgExists(true);
    } catch (err) {
      console.error("Error loading organization data:", err);
      setOrgExists(false);
    } finally {
      setLoading(false);
    }
  };

  fetchData();
}, [id, dispatch])

  return (
    <Fragment>
      <div className="relative min-h-screen overflow-hidden">
        {!darkMode && <div className="triangle-half absolute inset-0 z-0" />}

        <div
          className={`relative z-10 p-4 md:p-6 lg:p-8 transition-colors duration-300 ${
            darkMode
              ? "bg-gradient-to-br from-blue-950 to-blue-700 text-white"
              : "bg-gray-50 text-gray-900"
          }`}
        >
         
             <PageSectionHeader
  paths={[
              { label: "Dashboard", to: "/dashboard" },
              { label: "Organizations", to: "/dashboard/organization" },
              { label: name ? `${name} Details` : "Overview" },
            ]}
  icon={FaBuilding}
  title="Manage Your Organisation Information"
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
          

            {/* Tabs */}
            <div className="mb-4">
              <OrganizationTabComponent activeTab={activeTab} setActiveTab={setActiveTab}/>
            </div>

            {/* Content Section */}
            <section className="relative">
                <>
                  {/* Org Info Block */}
                  {activeTab === "Organiztion-information" && (
                    <div
                      className={`relative p-6 rounded-md shadow-inner mb-6 ${
                        darkMode ? "bg-blue-800 text-white" : "bg-gray-100 text-gray-800"
                      }`}
                    >
                      <UpdateOrganisation
                        isEditable={isEditable}
                        setIsEditable={setIsEditable}
                        isEditableByRole={isEditableByRole}
                        userRoles={userRoles}
                      />
                    </div>
                  )}

                  {/* Location Tab */}
                  {activeTab === "loction" && (
                    <div className="bg-white dark:bg-gray-900 p-4 rounded-md shadow-sm mb-6">
                      <LocationList locs={specficLists} />
                    </div>
                  )}

                  {/* Operator Tab */}
                  {activeTab === "operator-info" && (
                    <div className="bg-white dark:bg-gray-900 p-4 rounded-md shadow-sm mb-6">
                      <OperatorsList
                        totalPages={totalPages}
                        totalElements={totalElements}
                        operators={users}
                      />
                    </div>
                  )}

                  {/* Rate Info Tab */}
                  {activeTab === "rate-info" && (
                    <div className="bg-white dark:bg-gray-900 p-4 rounded-md shadow-sm mb-6">
                      <RateInfoOrg />
                    </div>
                  )}
                </>
            
            </section>
          </div>
        </div>
      </div>
    </Fragment>
  );
};

export default OrganizationInfo;
