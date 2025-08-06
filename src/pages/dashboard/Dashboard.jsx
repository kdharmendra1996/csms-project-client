import { useContext, useEffect, useState } from "react";
import {
  FaAward,
  FaUser,
  FaBuilding,
  FaMapMarkerAlt,
  FaChargingStation,
  FaUserTie,
  FaUsers,
  FaPlug,
} from "react-icons/fa";
import { MdBarChart } from "react-icons/md";

import Breadcrumb from "../../components/Breadcrumb";
import MiniStatisticsCard from "../../components/cards/MiniStatisticsCard";
import { TransectionTable } from "../../tables/TransectionTable";
import { DarkModeContext } from "../../theme/DarkModeContext";
import CardGrid from "../../components/cards/CardGrid";
import MapComponent from "../../components/MapComponent";

import { useDispatch, useSelector } from "react-redux";


import dashboardService from "../../services/dashboardService";

const Dashboard = () => {

  const { darkMode } = useContext(DarkModeContext);

  const { userInfo } = useSelector((state) => state.user);
  const { totalElements } = useSelector((state) => state.organization);
  const { totalElements: totalUser } = useSelector((state) => state.users);
  const { list } = useSelector((state) => state.location);
  const { pagedChargers } = useSelector((state) => state.chargers)


  const pageNumber = 0;


  const jwtRoles = userInfo?.jwtRoles || [];
  const normalizedRoles = jwtRoles.map((role) => role.replace("ROLE_", ""));
  const { totalElements: totalMembers } = useSelector((state) => state.members);





  const { totalElements: tagsCount, loading, error } = useSelector((state) => state.ocppTagId);

  dashboardService();


  const data = [
    {
      title: "Organisations",
      count: totalElements,
      url: "/organisation",
      icon: <FaBuilding className="text-xl text-blue-500" />,
      percentage: { text: "+5%" },
    },
    {
      title: "Locations",
      count: list?.length,
      url: "/location",
      icon: <FaMapMarkerAlt className="text-xl text-purple-500" />,
      percentage: { text: "+3%" },
    },
    {
      title: "Charge Stations",
      count: pagedChargers?.totalElements,
      url: "/charge-stations",
      icon: <FaChargingStation className="text-xl text-green-500" />,
      percentage: { text: "+10%" },
    },
   normalizedRoles.includes("SUPPORT") === false && {
  title: "Operators",
  count: totalUser,
  url: "/operators",
  icon: <FaUserTie className="text-xl text-orange-500" />,
  percentage: { text: "+7%" },
}
,

    {
      title: "Members",
      count: totalMembers,
      url: "/members",
      icon: <FaUsers className="text-xl text-indigo-500" />,
      percentage: { text: "+9%" },
    },
    {
      title: "OCPP Tags",
      count: tagsCount,
      url: "/ocpp-tage",
      icon: <FaPlug className="text-xl text-teal-500" />,
      percentage: { text: "+6%" },
    },
  ];

  const handleLocationSelect = (location) => {
    console.log("Selected location:", location);
    // Optional: Send to backend or update map
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-gray-100">
      {!darkMode && <div className="triangle-half absolute inset-0 z-0" />}

      <div className={`relative z-10 p-4 md:p-6 lg:p-8 transition-colors duration-300 ${darkMode ? "bg-blue-950 text-gray-200" : ""}`}>
        <Breadcrumb paths={[{ label: "Dashboard", to: "/dashboard" }]} />

        {/* Statistics */}
        <section className="grid gap-4 sm:gap-6 mt-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
          {data.map((item, index) => (
            <MiniStatisticsCard
              key={index}
              title={item.title}
              count={item.count}
              percentage={item.percentage}
              icon={{ component: item.icon }}
              darkMode={darkMode}
              url={item.url}
            />
          ))}
        </section>

        {/* Tables */}
        {/* <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
          <UserTable />
          <TransectionTable />
        </section> */}

        {/* Map */}
        <section className="mt-8 mb-6 p-2 shadow-2xl bg-white border border-gray-100">
          <h2 className="text-2xl font-bold mb-3">Charging Station Map</h2>
          <p className="text-gray-600 text-sm mb-5 leading-relaxed">
            <strong>PowerLogixTech</strong> delivers scalable EV infrastructure powered by smart OCPP systems.
            We help cities and companies electrify their fleets with ease.
          </p>
          <MapComponent darkMode={darkMode} onLocationSelect={handleLocationSelect} />
        </section>

        {/* Cards */}
        <section className="mt-6 md:mt-10">
          <CardGrid />
        </section>

        {/* Activity */}
        {/* <section className="mt-10">
          <h2 className="text-lg md:text-xl font-bold uppercase mb-4 text-white">Recent Activity</h2>
          <div className="overflow-x-auto">
            <OcppTable />
          </div>
        </section> */}
      </div>
    </div>
  );
};

export default Dashboard;
