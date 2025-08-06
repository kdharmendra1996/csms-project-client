import React, { useState, useRef, useEffect, useContext } from "react";
import {
  PanelLeft,
  BellRing,
  Settings2,
  SunMoon,
  LogOut,
  UserRound,
  Wallet2,
} from "lucide-react";
import NotificationPage from "../../pages/NotificationPage";
import { DarkModeContext } from "../../theme/DarkModeContext";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { doLogout } from "../../utils/authUtils";
import { BsPerson } from "react-icons/bs";
import { FaBuilding } from "react-icons/fa6";

const Navbar = ({ toggleSidebar }) => {
  const { darkMode, setDarkMode } = useContext(DarkModeContext);
  const [isNotificationOpen, setNotificationOpen] = useState(false);
  const notificationRef = useRef();

  const { userInfo } = useSelector((state) => state.user);
  const userRole = userInfo?.roles;

  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target)) {
        setNotificationOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    doLogout(() => {
      toast.success("Logged out successfully!");
      window.location.href = import.meta.env.VITE_LOGOUT_URI;
    });
  };

  const getGreetingText = () => {
    if (userRole === "SUPER_ADMIN") {
      return "Welcome, Super Admin";
    }
    if (userRole === "ADMIN") {
      return "Welcome, Admin";
    }
    return null;
  };

  return (
    <header
      className={`px-4 py-3 md:px-8 sticky top-0 z-40 shadow-md flex justify-between items-center border-b backdrop-blur-md ${
        darkMode
          ? "bg-gradient-to-r from-blue-900 via-blue-800 to-blue-700 text-white border-blue-700"
          : "bg-gradient-to-r from-green-50 via-green-100 to-green-200 text-green-900 border-green-300"
      }`}
    >
      {/* Left Side */}
      <div className="flex items-center gap-3 w-full">
        <PanelLeft
          size={26}
          title="Toggle Sidebar"
          onClick={toggleSidebar}
          className="cursor-pointer p-1 rounded-md border hover:scale-105 transition-all duration-300 
            border-green-400 dark:border-gray-600"
        />
        {getGreetingText() && (
          <h1 className="text-lg font-semibold animate-slide-in-left flex items-center gap-2">
            {getGreetingText()}
          </h1>
        )}
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-3 md:gap-5 relative">
        {/* Theme Toggle */}
        <button
          onClick={() => setDarkMode((prev) => !prev)}
          className="rounded-full p-2 hover:bg-opacity-20 transition"
          title="Toggle theme"
        >
          <SunMoon size={20} />
        </button>

        {/* Notifications */}
        <div className="relative" ref={notificationRef}>
          <BellRing
            size={20}
            onClick={() => setNotificationOpen((prev) => !prev)}
            className="cursor-pointer hover:scale-110 transition-transform duration-200"
          />
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded-full animate-ping">
            3
          </span>
          {isNotificationOpen && (
            <div
              className={`absolute right-0 mt-3 z-30 w-72 sm:w-80 h-96 rounded-lg border shadow-lg overflow-hidden backdrop-blur-md transition ${
                darkMode
                  ? "bg-blue-900 text-white border-gray-700"
                  : "bg-white text-green-900 border-green-300"
              }`}
            >
              <NotificationPage />
            </div>
          )}
        </div>

    {/* User Menu */}
<div className="relative group mr-1">
  <div className="w-9 h-9 rounded-full overflow-hidden cursor-pointer border-2 border-green-400">
    <img
      src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
      alt="User avatar"
      className="w-full h-full object-cover"
    />
  </div>

  {/* Dropdown */}
  <div
    className={`hidden group-hover:flex flex-col absolute right-0 mt-4 z-40 w-64 sm:w-72 rounded-xl shadow-xl border backdrop-blur-md transition-all duration-200 ${
      darkMode
        ? "bg-blue-900 text-white border-blue-700"
        : "bg-white text-green-900 border-green-300"
    }`}
  >
    {/* Profile Summary */}
    <div
      className={`flex items-center gap-3 px-5 py-4 rounded-t-xl ${
        darkMode ? "bg-blue-800" : "bg-green-100"
      }`}
    >
      <img
        src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
        alt="User"
        className="w-10 h-10 rounded-full object-cover border-2 border-green-300"
      />
      <div>
        <p className="font-semibold text-base leading-tight">
          {userInfo?.firstName} {userInfo?.lastName}
        </p>
        <p className="text-xs font-light truncate">{userInfo?.email}</p>
        <p className="text-xs font-medium mt-1 truncate italic">{userRole}</p>
      </div>
    </div>

    {/* Menu Items */}
    <ul className="text-sm divide-y divide-gray-200 dark:divide-blue-800">
      <li>
        <Link
          to={`/dashboard/${userInfo?.orgId}`}
          className="flex items-center gap-2 px-5 py-3 hover:bg-green-50 dark:hover:bg-blue-800 transition-all"
        >
          <FaBuilding className="text-green-600" size={18} />
          My Organizations
        </Link>
      </li>
      <li>
        <Link
          to="/dashboard/profile/me"
          className="flex items-center gap-2 px-5 py-3 hover:bg-green-50 dark:hover:bg-blue-800 transition-all"
        >
          <BsPerson className="text-green-600" size={18} />
          Profile
        </Link>
      </li>
      <li className="flex items-center gap-2 px-5 py-3 text-gray-500 cursor-default">
        <Wallet2 className="text-green-600" size={18} />
        Earnings
      </li>
    </ul>

    {/* Logout */}
    <div className="border-t border-gray-200 dark:border-blue-800">
      <div
        onClick={handleLogout}
        className="flex items-center gap-3 px-5 py-3 text-sm text-red-500 hover:bg-red-100 dark:hover:bg-red-900 hover:text-red-700 cursor-pointer transition-all"
      >
        <LogOut className="text-red-400" size={18} />
        Sign out
      </div>
    </div>
  </div>
</div>

      </div>
    </header>
  );
};

export default Navbar;
