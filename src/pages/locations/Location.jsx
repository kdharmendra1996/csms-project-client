import React, { useContext, useEffect } from "react";
import { DarkModeContext } from "../../theme/DarkModeContext";
import Breadcrumb from "../../components/Breadcrumb";
import LocationList from "../../tables/LocationsList";
import { useDispatch, useSelector } from "react-redux";
import useFetchLocation from "../../services/useFetchLocation";
import PageHeader from "../../components/PageHeader";

const Location = () => {
  const { darkMode } = useContext(DarkModeContext);

  const { userInfo } = useSelector((state) => state.user);
  const { list } = useSelector((state) => state.location);
  console.log(list)
  
  // Default pagination
  const pageNumber = 0;
  const pageSize = 10;

 useFetchLocation({ userInfo, pageNumber });

  return (
    <div className="relative min-h-screen overflow-hidden bg-gray-100">
      {!darkMode && <div className="triangle-half absolute inset-0 z-0" />}

      <div
        className={`relative z-10 transition-colors duration-300 p-4 md:p-6 lg:p-8 ${
          darkMode ? "bg-gradient-to-br from-blue-950 to-blue-700 text-white" : ""
        }`}
      >

        <PageHeader              
         title=" All Locations Information"
          paths={[
            { label: "Dashboard", to: "/dashboard" },
            { label: "Location", to: "/dashboard/locations" },
            { label: "All" },
          ]}
         />
        

        <section className="w-full mt-4">
          <LocationList locs={list} />
        </section>
      </div>
    </div>
  );
};

export default Location;
