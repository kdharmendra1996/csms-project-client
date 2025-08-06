

import React, { Fragment, useContext, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { DarkModeContext } from '../../theme/DarkModeContext';
import Breadcrumb from '../../components/Breadcrumb';
import ChargeStationModelList from '../../tables/ChargeStationModelList';
import { fetchChargeStationModelsPaged } from '../../hooks/chargeStationModelSlice';
import PageHeader from '../../components/PageHeader';

const ChargeStationModel = () => {
  const { darkMode } = useContext(DarkModeContext);
  

  return (
    <Fragment>
      <div className="relative min-h-screen overflow-hidden">
        {!darkMode && <div className="triangle-half absolute inset-0 z-0" />}
        <div
          className={`relative z-10 transition-colors duration-300 p-4 md:p-6 lg:p-8 ${darkMode
              ? "bg-gradient-to-br from-blue-950 to-blue-700 text-white"
              : ""
            }`}
        >
           <PageHeader           
                    title="Charge Station Model List"
           paths={[
              { label: "Dashboard", to: "/dashboard" },
              { label: "Charge Station Model", to: "/dashboard/charge-station/model" },
              { label: "List" },
            ]}
                    />
          

          <section className="w-full mt-4">
             <ChargeStationModelList />
          </section>
        </div>
      </div>
    </Fragment>
  );
};

export default ChargeStationModel;
