import React, { useState, useContext, useEffect } from "react";
import Navbar from "../components/header/Navbar";
import Sidebar from "../components/sidebar/Sidebar";
import { DarkModeContext } from "../theme/DarkModeContext";
import { useDispatch } from "react-redux";
import { fetchCurrentUser } from "../hooks/slices/currentUserSlice";


const DashboardLayout = ({ children }) => {
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(false);
  const { darkMode } = useContext(DarkModeContext);
  const dispatch = useDispatch();

   useEffect(() => {
    dispatch(fetchCurrentUser());
  }, [dispatch]);

  
  return (
    <div className={`flex h-screen overflow-hidden`}>
      {/* Sidebar */}
      <div
        className={`fixed md:static z-40 transition-all duration-300 ease-in-out ${
          isSidebarExpanded
            ? "translate-x-0 w-64"
            : "-translate-x-full w-0 md:w-20"
        } md:translate-x-0 h-full`}
      >
        <Sidebar isExpanded={isSidebarExpanded} darkMode={darkMode} />
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col ml-0 ">
        <Navbar toggleSidebar={() => setIsSidebarExpanded((prev) => !prev)} />
        <main className="flex-1 overflow-auto p-3">{children}</main>


    <footer
      className={`px-4 py-1 text-center text-xs border-t ${
         darkMode
          ? "bg-blue-950 text-gray-300 border-gray-700"
          : "bg-white text-green-700 border-green-200"
      }`}
    >
        © {new Date().getFullYear()} <span className="font-semibold text-xs t-1">powerlogixtech</span>. All rights reserved.
    </footer>


      </div>
    </div>
  );
};

export default DashboardLayout;
