import React, { useContext } from 'react'
import { DarkModeContext } from '../../theme/DarkModeContext'
import Breadcrumb from '../../components/Breadcrumb';
import ChargePointsList from '../../tables/ChargeList';

const Charging = () => {
  const { darkMode } = useContext(DarkModeContext);

  return (
    <>
      <div className="relative min-h-screen overflow-hidden">
        {!darkMode && <div className="triangle-half absolute inset-0 z-0" />}

        <div
          className={`relative z-10 transition-colors duration-300 p-4 md:p-6 lg:p-8 ${darkMode
              ? "bg-gradient-to-br from-blue-950 to-blue-700 text-white"
              : ""
            }`}
        >

          <Breadcrumb
            paths={[
              { label: "Dashboard", to: "/dashboard" },
              { label: "Charge", to: "/dashboard/charge" },
              { label: "Charge Station" },
            ]}
          />

          <h2 className={`heading-1 ${darkMode ? "text-white" : " h-green"}`}>All Charge Station list</h2>

          <section className="w-full  mt-4">
            <ChargePointsList />
          </section>
        </div>
      </div>
    </>
  )
}

export default Charging