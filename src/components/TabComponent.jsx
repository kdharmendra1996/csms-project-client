import React, { useContext } from "react";
import { DarkModeContext } from "../theme/DarkModeContext";
import {
  Info,
  Wrench,
  Power,
  Image as ImageIcon,
  Star,
  CreditCard,
  BatteryCharging,
  ListTree,
} from "lucide-react";
import { useSelector } from "react-redux";

const tabs = [
  { id: "information", label: "Charge Station informations", icon: <Info size={16} /> },
  { id: "installation", label: "Installation", icon: <Wrench size={16} />,roles: ["SUPER_ADMIN","ADMIN"] },
  { id: "remote", label: "Remote Actions", icon: <Power size={16} />, roles: ["VENDOR","SUPPORT"] },
  { id: "photo", label: "Photo", icon: <ImageIcon size={16} />, roles: ["SUPPORT"] },
  { id: "reviews", label: "Reviews", icon: <Star size={16} />,roles: ["ADMIN","SUPER_ADMIN"] },
  { id: "transection", label: "Transactions", icon: <CreditCard size={16} />, roles: ["SUPPORT"] },
  { id: "session", label: "Charging Session", icon: <BatteryCharging size={16} />, roles: ["SUPPORT"] },
  { id: "csms", label: "CSMS Logs", icon: <ListTree size={16} />, roles: ["SUPER_ADMIN","ADMIN","VENDOR","SUPPORT"] },
];

const TabComponent = ({ activeTab, setActiveTab }) => {
  const { darkMode } = useContext(DarkModeContext);
  const { userInfo } = useSelector((state) => state.user);
  const userRoles = userInfo?.jwtRoles || [];

  // Only show a tab if it has no roles or if the current user has at least one of the allowed roles
  const isTabVisible = (tab) =>
    !tab.roles || tab.roles.some((role) => userRoles.includes(role));

  return (
    <div className="relative mt-2 mb-4 gap-3 flex flex-wrap justify-start text-xs font-semibold">
      {tabs
        .filter(isTabVisible)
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
            {/* {tab.icon} */}
            {tab.label}
          </button>
        ))}
    </div>
  );
};

export default TabComponent;
