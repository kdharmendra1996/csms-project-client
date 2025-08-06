import React, { Fragment, useContext, useState } from "react";
import Breadcrumb from "../../components/Breadcrumb";
import { useParams } from "react-router-dom";
import TabComponent from "../../components/TabComponent";

import FieldInformation from "../FieldInformation";
import RemoteActions from "../../components/RemoteActions ";
import Photo from "../../components/Photo";
import TransactionInfo from "../../components/TransactionInfo";
import ChargingSessionInfo from "../../components/ChargingSessionInfo";
import CSMSLogs from "../../components/CSMSLogs";
import ChargePointForm from "../../components/ChargePointForm";
import { DarkModeContext } from "../../theme/DarkModeContext";
import { useSelector } from "react-redux";

import EditButton from "../../components/EditButton";

import { MdEvStation } from "react-icons/md";
import InstallationInfo from "../Installations/InstallationInfo";
import ReviewPage from "../Review/ReviewPage";
import OcppLogTable from "../../csms/tables/OcppLogTable";
import LogsList from "../../csms/tables/LogsList";
import PageSectionHeader from "../../components/PageSectionHeader";

const ChargeInfo = () => {
  const { darkMode } = useContext(DarkModeContext);
  const { id, locId } = useParams();

  const [org, setOrg] = useState(null); // This should ideally be set via effect or props
  const [activeTab, setActiveTab] = useState("information");
  const [isEditable, setIsEditable] = useState(false);

  const { userInfo } = useSelector((state) => state.user);
  const userRoles = userInfo?.jwtRoles || [];
  const isEditableByRole =
    userRoles.includes("SUPER_ADMIN") || userRoles.includes("ADMIN");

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
              { label: "Dashboard", to: "/dashboard" },
              { label: "Locations", to: "/dashboard/organization" },
              { label: org?.personName || "Overview" },
            ]}
  icon={MdEvStation}
  title="   Manage Your Charger Station Information"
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
            <div className="flex items-center gap-2 mb-6">
              <TabComponent activeTab={activeTab} setActiveTab={setActiveTab} />
            </div>

            <div className="relative py-8 px-1 md:px-12 bg-green-600 overflow-hidden rounded-0">
               <div
  className={`absolute inset-0 clip-path-custom ${
    darkMode ? "bg-blue-800" : "bg-gray-100"
  }`}
  aria-hidden="true"
/>

              <section className="relative z-10">
                <div>
                  {activeTab === "information" && (
                  <ChargePointForm
                    id={id}
                    locId={locId}
                    isEditable={isEditable}
                    setIsEditable={setIsEditable}
                    isEditableByRole={isEditableByRole}
                  />
                )}
                </div>
               <div className="">
                 {activeTab === "installation" && <InstallationInfo />}
                {activeTab === "remote" && <RemoteActions />}
                {activeTab === "photo" && <Photo />}
                {activeTab === "reviews" && <ReviewPage />}
                {activeTab === "transection" && <TransactionInfo />}
                {activeTab === "session" && <ChargingSessionInfo />}
                {/* {activeTab === "csms" && <OcppLogTable/>} */}
                {/* {activeTab === "csms" && <CSMSLogs/>} */}
                {activeTab === "csms" && <LogsList/>}
               </div>
              </section>

              <div className="mt-4 flex justify-end relative z-10">
                <FieldInformation />
              </div>
            </div>
          </div>
        </div>
      </div>
    </Fragment>
  );
};

export default ChargeInfo;
