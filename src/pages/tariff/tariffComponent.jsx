import React, { Fragment, useContext } from "react";
import { DarkModeContext } from "../../theme/DarkModeContext";
import Breadcrumb from "../../components/Breadcrumb";
// import Tariff from "./Tariff"; // ✅ Ensure this is the correct path
import TariffList from "./TariffList"; // ✅ Ensure this is the correct path
import PageHeader from "../../components/PageHeader";

const TariffComponent = () => {
  const { darkMode } = useContext(DarkModeContext);

  return (
    <Fragment>
      <div className="relative min-h-screen overflow-hidden bg-gray-100">
        {!darkMode && <div className="triangle-half absolute inset-0 z-0" />}

        <div
          className={`relative z-10 transition-colors duration-300 p-4 md:p-6 lg:p-8 ${
            darkMode
              ? "bg-gradient-to-br from-blue-950 to-blue-700 text-white"
              : ""
          }`}
        >
         

           <PageHeader          
                      title="Tariff Overview"
                      paths={[
              { label: "Dashboard", to: "/dashboard" },
              { label: "Tariff", to: "/dashboard/tariff" },
              { label: "Overview" },
            ]}
            />


          {/* <Tariff /> */}

          <section className="mt-10">
            <h2 className="text-xl font-semibold mb-2">Available Tariffs</h2>
            <TariffList />
          </section>
        </div>
      </div>
    </Fragment>
  );
};

export default TariffComponent;
