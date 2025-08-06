

import { useState } from "react";
import {
  LayoutDashboard,
  ActivitySquare,
  Landmark,
  Map,
  ShieldCheck,
  UserPlus,
  UserSquare,
  CreditCard,
  Banknote,
  CalendarCheck,
  ParkingCircle,
  Settings2,
  FileBarChart,
  BadgeDollarSign,
  History,
  UsersRound,
  Users,
  UserCircle2,
  ScrollText,
  Search,
  Eye,
  User,
  TagIcon,
} from "lucide-react";
import { RiMessage3Fill } from "react-icons/ri";
import SidebarMenuItem from "./SidebarMenuItem";
import SidebarLink from "./SidebarLink";
import SidebarTitle from "./SidebarTitle";
import { useSelector } from "react-redux";

// Link groups
const userLinks = [
  { path: "/dashboard/users", label: "User Directory", icon: Users },
  { path: "/user/profile", label: "My Profile", icon: UserCircle2 },
  { path: "/user/activity", label: "User Logs", icon: ScrollText },
];

const evChargingLinks = [
  { path: "/ev-charging/basic", label: "List", icon: Search },
  { path: "/ev-charging/advanced", label: "Request", icon: TagIcon },
  // { path: "/ev-charging/ocpp", label: "OCPP Config", icon: Map },
];

const stationLinks = [
  { path: "/dashboard/charge-stations", label: "List", icon: Search },
  { path: "/dashboard/charge-station/model", label: "Charge Station Model", icon: ParkingCircle },
  { path: "/stations/reports", label: "Station Reports", icon: FileBarChart },
];

const Sidebar = ({ isExpanded, darkMode }) => {
  const { userInfo } = useSelector((state) => state.user);
  const userRole = userInfo?.roles;
  const [isEvMenuOpen, setEvMenuOpen] = useState(false);
  const [isStationMenuOpen, setStationMenuOpen] = useState(false);
  const [isUserMenuOpen, setUserMenuOpen] = useState(false);

const isAdmin = userRole === "SUPER_ADMIN" || userRole === "ADMIN";
const isVendor = userRole === "VENDOR";
const isSupport = userRole === "SUPPORT";
const isSuperAdminVendor = ["SUPER_ADMIN", "ADMIN", "VENDOR"].includes(userRole);
  const containerStyle = darkMode
    ? "bg-gradient-to-b from-blue-900 via-blue-950 to-blue-900 text-white border-blue-800"
    : "bg-gradient-to-b from-green-100 via-white to-green-100 text-green-900 border-green-300";

  const headerStyle = darkMode
    ? "bg-gradient-to-r from-blue-800 via-blue-900 to-blue-800 border-blue-800"
    : "bg-gradient-to-r from-green-200 via-green-50 to-green-200 border-green-300";

  return (
    <>
      {/* Mobile backdrop */}
      <div
        className={`md:hidden fixed inset-0 bg-black bg-opacity-40 z-40 transition-opacity duration-300 ${
          isExpanded ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={() => {
          const collapseEvent = new CustomEvent("collapseSidebar");
          window.dispatchEvent(collapseEvent);
        }}
      />

      {/* Sidebar */}
      <aside
        className={`${containerStyle} shadow-xl transition-all duration-300 ease-in-out flex flex-col 
          h-full z-50 fixed md:static top-0 left-0
          ${isExpanded ? "w-64" : "w-0 md:w-[80px]"} 
          overflow-hidden`}
      >
        {/* Header */}
        <div className={`hidden md:flex p-4 border-b items-center h-32 shadow-inner ${headerStyle}`}>
          <div className="flex items-center gap-4">
            <img
              className={`w-12 h-12 rounded-full border-4 shadow-lg ${
                darkMode ? "border-blue-400" : "border-green-400"
              }`}
              src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
              alt="User Avatar"
            />
            {isExpanded && (
              <div>
                <h5 className="text-base font-semibold tracking-wide">
                  {userInfo?.firstName} {userInfo?.lastName}
                </h5>
                <p className="text-xs opacity-70 italic">{userRole}</p>
              </div>
            )}
          </div>
        </div>

        {/* Navigation */}
        <nav
          className={`flex-1 p-3 font-medium space-y-3 overflow-auto h-full ${
            darkMode ? "d-scrollbar" : "t-scrollbar"
          }`}
        >
         <SidebarTitle isExpanded={isExpanded} title="Overview" darkMode={darkMode} />
<SidebarLink to="/dashboard" icon={LayoutDashboard} label="Dashboard" isExpanded={isExpanded} darkMode={darkMode} />

{/* Admin Section */}
{isAdmin && (
  <>
    <SidebarTitle isExpanded={isExpanded} title="Manage" darkMode={darkMode} />
    <SidebarLink to="/dashboard/organisation" icon={Landmark} label="Organisation" isExpanded={isExpanded} darkMode={darkMode} />
    <SidebarLink to="/dashboard/location" icon={Map} label="Locations" isExpanded={isExpanded} darkMode={darkMode} />
    <SidebarLink to="/dashboard/operators" icon={User} label="Operators" isExpanded={isExpanded} darkMode={darkMode} />

    <SidebarTitle isExpanded={isExpanded} title="Network" darkMode={darkMode} />
    <SidebarLink to="/dashboard/members" icon={UserSquare} label="Member" isExpanded={isExpanded} darkMode={darkMode} />
    <SidebarMenuItem
      icon={CreditCard}
      label="Cards"
      isExpanded={isExpanded}
      isOpen={isEvMenuOpen}
      setIsOpen={setEvMenuOpen}
      subLinks={evChargingLinks}
      darkMode={darkMode}
    />
    <SidebarLink to="/dashboard/transactions" icon={Banknote} label="Transactions" isExpanded={isExpanded} darkMode={darkMode} />
    <SidebarLink to="/reservations" icon={CalendarCheck} label="Reservations" isExpanded={isExpanded} darkMode={darkMode} />
    <SidebarLink to="/reviews/list" icon={RiMessage3Fill} label="Reviews" isExpanded={isExpanded} darkMode={darkMode} />

    <SidebarTitle isExpanded={isExpanded} title="Charger" darkMode={darkMode} />
    <SidebarLink to="/dashboard/charge-session" icon={History} label="Charging Sessions" isExpanded={isExpanded} darkMode={darkMode} />
    {isAdmin && (
 <>
 
   <SidebarMenuItem
  icon={Eye}
  label="Charge Station"
  isExpanded={isExpanded}
  isOpen={isStationMenuOpen}
  setIsOpen={setStationMenuOpen}
  subLinks={stationLinks} // 👈 show all
  darkMode={darkMode}
/>

 </>

)}
    <SidebarLink to="/dashboard/tarrif" icon={BadgeDollarSign} label="Tariff Plans" isExpanded={isExpanded} darkMode={darkMode} />
    <SidebarLink to="/reports" icon={FileBarChart} label="System Reports" isExpanded={isExpanded} darkMode={darkMode} />

    <SidebarTitle isExpanded={isExpanded} title="User Access" darkMode={darkMode} />
    <SidebarMenuItem
      icon={UsersRound}
      label="User Management"
      isExpanded={isExpanded}
      isOpen={isUserMenuOpen}
      setIsOpen={setUserMenuOpen}
      subLinks={userLinks}
      darkMode={darkMode}
    />
  </>
)}

{/* Vendor Section */}
{isVendor && (
  <>
    <SidebarTitle isExpanded={isExpanded} title="Manage" darkMode={darkMode} />
    <SidebarLink to="/dashboard/organisation" icon={Landmark} label="Organisation" isExpanded={isExpanded} darkMode={darkMode} />
    <SidebarLink to="/dashboard/operators" icon={User} label="Operators" isExpanded={isExpanded} darkMode={darkMode} />
<SidebarMenuItem
  icon={Eye}
  label="Charge Station"
  isExpanded={isExpanded}
  isOpen={isStationMenuOpen}
  setIsOpen={setStationMenuOpen}
  subLinks={[stationLinks[0]]} // 👈 only one link shown
  darkMode={darkMode}
/>

    
  </>
)}



{/* Support Section */}
{isSupport && (
  <>
    <SidebarTitle isExpanded={isExpanded} title="Overview" darkMode={darkMode} />
    <SidebarLink to="/dashboard" icon={LayoutDashboard} label="Dashboard" isExpanded={isExpanded} darkMode={darkMode} />

    <SidebarTitle isExpanded={isExpanded} title="Manage" darkMode={darkMode} />
    <SidebarLink to="/dashboard/organisation" icon={Landmark} label="Organisation" isExpanded={isExpanded} darkMode={darkMode} />
    <SidebarLink to="/dashboard/location" icon={Map} label="Locations" isExpanded={isExpanded} darkMode={darkMode} />

    <SidebarTitle isExpanded={isExpanded} title="Network" darkMode={darkMode} />
    <SidebarLink to="/dashboard/members" icon={UserSquare} label="Member" isExpanded={isExpanded} darkMode={darkMode} />
    <SidebarLink to="/dashboard/transactions" icon={Banknote} label="Transactions" isExpanded={isExpanded} darkMode={darkMode} />

    <SidebarTitle isExpanded={isExpanded} title="Charger" darkMode={darkMode} />
    <SidebarLink to="/dashboard/charge-session" icon={History} label="Charging Sessions" isExpanded={isExpanded} darkMode={darkMode} />
  </>
)}

        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
