import React, { useContext } from "react";
import { DarkModeContext } from "../theme/DarkModeContext";
import {
  MapPin,
  UserCog,
  BadgeDollarSign,
  User,
} from "lucide-react";
import { FaBuilding } from "react-icons/fa";
import { useSelector } from "react-redux";

const allTabs = [
  {
    id: "Organiztion-information",
    label: "Organization",
    icon: <FaBuilding size={16} />,
    visibleTo: ["SUPER_ADMIN", "ADMIN", "VENDOR", "SUPPORT"],
  },
  {
    id: "loction",
    label: "Location",
    icon: <MapPin size={16} />,
    visibleTo: ["SUPER_ADMIN", "ADMIN"],
  },
  {
    id: "operator-info",
    label: "Operator",
    icon: <User size={16} />,
    visibleTo: ["SUPER_ADMIN", "ADMIN", "VENDOR"],
  },
  {
    id: "rate-info",
    label: "Rate Info",
    icon: <BadgeDollarSign size={16} />,
    visibleTo: ["SUPER_ADMIN", "ADMIN"],
  },
];

const OrganizationTabComponent = ({ activeTab, setActiveTab}) => {
  const { darkMode } = useContext(DarkModeContext);
    const { userInfo } = useSelector((state) => state.user);
  const userRoles = userInfo?.jwtRoles || [];
console.log(userRoles)
  const hasAccess = (visibleTo) =>
    visibleTo.some((role) => userRoles.includes(role));

  return (
    <div className="relative mt-2 mb-4 gap-3 flex flex-wrap justify-start text-xs font-semibold t-1">
      {allTabs
        .filter((tab) => hasAccess(tab.visibleTo))
        .map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-3 py-2 rounded-full shadow-md transition duration-200
              ${
                activeTab === tab.id
                  ? darkMode
                    ? "bg-blue-800 text-green-300"
                    : "bg-green-100 text-green-600"
                  : darkMode
                  ? "bg-blue-800 text-white hover:bg-blue-900 hover:text-green-300"
                  : "bg-white hover:bg-green-50 hover:text-green-600"
              }`}
          >
            {activeTab === tab.id}
            {tab.icon}
            {tab.label}
          </button>
        ))}
    </div>
  );
};

export default OrganizationTabComponent;
