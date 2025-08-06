import React, { Fragment, useContext, useState } from "react";
import { useSelector } from "react-redux";
import { DarkModeContext } from "../../../theme/DarkModeContext";
import { FaUserSlash, FaUser, FaEnvelope, FaBuilding, FaUserCircle, FaEdit, FaIdCard } from "react-icons/fa";
import { CgCalendarDates } from "react-icons/cg";
import { SiParrotsecurity } from "react-icons/si";
import { FcManager } from "react-icons/fc";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/Breadcrumb";
import Accordion from "../../../components/Accordion/Accordion";
import { requestPasswordReset } from "../../../auth/AuthService";
import { toast } from "react-toastify";
import ResetPasswordModal from "../../../pages/authentication/ResetPasswordModal";
import PageHeader from "../../../components/PageHeader";

const Profile = () => {
  const { darkMode } = useContext(DarkModeContext);
  const { userInfo, loading } = useSelector((state) => state.user);
  const [isOpen, setIsOpen] = useState(false);

  if (loading || !userInfo) {
    return (
      <div className="text-center text-gray-500 dark:text-white py-20">
        Loading profile...
      </div>
    );
  }

  const {
    firstName,
    lastName,
    email,
    jwtRoles,
    userId,
    pesId,
    createdBy,
    orgId,
    createdAt,
  } = userInfo;

  const handleResetPassword = async () => {
    try {
      await requestPasswordReset(email);
      toast.success(`Reset password email sent to ${email}`);
    } catch (error) {
      toast.error(error.message || "Failed to send reset password email.");
    }
  };

  return (
    <Fragment>
      <div className="relative min-h-screen overflow-hidden">
        {!darkMode && <div className="triangle-half absolute inset-0 z-0" />}
        <div
          className={`relative z-10 transition-colors duration-300 p-4 md:p-6 lg:p-8 ${
            darkMode
              ? "bg-gradient-to-br from-blue-950 to-blue-700 text-white"
              : "bg-gray-50 text-black"
          }`}
        >
          

            <PageHeader
            icon={FcManager}
            title=" Manage Your Information"
           paths={[
              { label: "Dashboard", to: "/dashboard" },
              { label: "My Profile", to: "/dashboard/profile" },
            ]}
          />

          <div className={`mt-6 max-w-5xl mx-auto shadow-md rounded-xl p-6 
            ${darkMode ? "bg-blue-900" : "bg-white"}
          `}>
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-4">
                <img
                  src="/profile.png"
                  alt="profile"
                  className={`w-20 h-20 rounded-full object-cover border-2 
                    ${darkMode ? "border-blue-300" : "border-green-500"}`}
                />
                <div>
                  <h2 className="text-2xl font-bold mb-1">
                    <span className="px-2 rounded text-green-600 dark:text-green-300">
                      {firstName}
                    </span>{" "}
                    <span className="text-green-600 dark:text-green-300">
                      {lastName}
                    </span>
                  </h2>
                  <p className="text-sm text-gray-500 dark:text-gray-300">
                    {email}
                  </p>
                </div>
              </div>

              <Link
                to={`/dashboard/update/update-operators/${userId}/${firstName}`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium text-white bg-green-500 hover:bg-green-600 shadow focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-300"
              >
                <FaEdit /> Edit
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
              <ProfileItem icon={<FaEnvelope />} label="Email" value={email} />
              <ProfileItem icon={<FaUser />} label="Role" value={jwtRoles?.join(", ")} />
              <ProfileItem icon={<FaIdCard />} label="User ID" value={userId} />
              <ProfileItem icon={<FaIdCard />} label="PES ID" value={pesId} />
              <ProfileItem icon={<FaUser />} label="Created By" value={createdBy} />
              <ProfileItem icon={<FaBuilding />} label="Organization ID" value={orgId || "Not assigned"} />
            </div>
          </div>

          <div className={`mt-6 max-w-5xl mx-auto relative rounded-lg 
            ${darkMode ? "bg-blue-900" : "bg-white"}
          `}>
            <Accordion
              isOpen={isOpen}
              toggle={() => setIsOpen(!isOpen)}
              icon={<SiParrotsecurity size={16} />}
              title="Action"
            >
              <h4 className="font-semibold mb-1 text-black dark:text-white">
                Reset Operator Password
              </h4>
              <p className="mb-4 text-sm text-gray-600 dark:text-gray-300">
                Sends a reset password email to the operator.
              </p>

              <ResetPasswordModal email={email} />
            </Accordion>
          </div>

          <div className={`mt-6 max-w-5xl mx-auto p-4 rounded-xl shadow
            ${darkMode ? "bg-blue-900 text-white" : "bg-white text-black"}
          `}>
            <h4 className="text-md mb-2 font-semibold">Operator Information</h4>
            <p className={`flex items-center text-xs gap-1 ${darkMode ? "text-white" :"text-gray-800"}`}>
              <CgCalendarDates size={16} className="mr-1 text-green-600" />
              <span className="font-semibold">Created Date:</span>
              <span>{createdAt ? new Date(createdAt).toLocaleString() : "N/A"}</span>
            </p>
          </div>
        </div>
      </div>
    </Fragment>
  );
};

const ProfileItem = ({ icon, label, value }) => {
  const { darkMode } = useContext(DarkModeContext);

  return (
    <div className="flex items-center gap-3">
      <span className="text-green-600 dark:text-blue-300">{icon}</span>
      <div>
        <p className={`text-sm font-medium ${darkMode ? "text-white" : "text-gray-800"}`}>
          {label}
        </p>
        <p className={`text-[13px] font-semibold ${darkMode ? "text-white" : "text-gray-800"}`}>
          {value || "N/A"}
        </p>
      </div>
    </div>
  );
};




export default Profile;
