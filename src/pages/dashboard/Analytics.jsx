import { Breadcrumb } from "flowbite-react";
import { useContext } from "react";
import { useSelector } from "react-redux";
import { FaUserTie, FaMapMarkerAlt, FaBuilding } from "react-icons/fa";
import { MdEvStation } from "react-icons/md";

import AnalyticsCard from "../../components/cards/AanalyticsCard";
import AanalytcsPageTable from "../../components/cards/AanalytcsPageTable";
import BarChartComponent from "../../charts/BarChartComponent";
import { DarkModeContext } from "../../theme/DarkModeContext";
import { AnalyticsRecord } from "./AnalyticsRecord";
import dashboardService from "../../services/dashboardService";
import PageHeader from "../../components/PageHeader";

const Analytics = () => {
  const { darkMode } = useContext(DarkModeContext);
  const { userInfo } = useSelector((state) => state.user);
  const { totalElements } = useSelector((state) => state.organization);
  const { totalElements: totalUser } = useSelector((state) => state.users);
  const { list } = useSelector((state) => state.location);
  const { pagedChargers } = useSelector((state) => state.chargers);
  const { totalElements: totalMembers } = useSelector((state) => state.members);

  dashboardService(); // side effect call

  const jwtRoles = userInfo?.jwtRoles || [];
  const normalizedRoles = jwtRoles.map((role) => role.replace("ROLE_", ""));

  const data = [
    {
      title: "Organisation",
      count: totalElements,
      percentage: "+12.5%",
      Icon: FaBuilding,
      size: 28,
      url: "/organisation",
    },
    {
      title: "Location",
      count: list?.length,
      percentage: "+8.9%",
      url: "/location",
      Icon: FaMapMarkerAlt,
      size: 28,
    },
    {
      title: "Operator",
      count: totalUser,
      percentage: "+15.2%",
      Icon: FaUserTie,
      url: "/operators",
      size: 28,
    },
    {
      title: "Charge Station",
      count: pagedChargers?.totalElements,
      percentage: "-2.1%",
      Icon: MdEvStation,
      size: 28,
      url: "/charge-stations",
    },
  ];

  return (
    <div className="relative min-h-screen bg-gray-100 overflow-hidden">
      {!darkMode && <div className="triangle-half absolute inset-0 z-0" />}

      <div
        className={`relative z-10 transition-colors duration-300 p-4 sm:p-6 md:p-8 ${
          darkMode ? "bg-gradient-to-br from-blue-950 to-blue-700 text-white" : ""
        }`}
      >
        <Breadcrumb
          paths={[
            { label: "Dashboard", to: "/dashboard" },
            { label: "Organization", to: "/dashboard/organization" },
            { label: "Locations" },
          ]}
        />

         <PageHeader           
            title=" Analytics"
            paths={[
            { label: "Dashboard", to: "/dashboard" },
            { label: "Organization", to: "/dashboard/organization" },
            { label: "Locations" },
          ]}  />

        
        {/* Analytics Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
          {data.map((item, key) => (
            <AnalyticsCard
              key={key}
              url={item.url}
              title={item.title}
              count={item.count}
              percentage={item.percentage}
              Icon={item.Icon}
              size={item.size}
            />
          ))}
        </section>

        {/* Record Chart */}
        <section className="mt-10">
          <AnalyticsRecord />
        </section>

        {/* Optional: Chart and Table Section */}
        {/* 
        <section className="flex flex-col lg:flex-row gap-6 mt-10">
          <div className="flex-1 min-w-0 overflow-x-auto">
            <BarChartComponent />
          </div>
          <div className="w-full lg:w-1/3 min-w-0 overflow-x-auto">
            <AanalytcsPageTable />
          </div>
        </section> 
        */}
      </div>
    </div>
  );
};

export default Analytics;
