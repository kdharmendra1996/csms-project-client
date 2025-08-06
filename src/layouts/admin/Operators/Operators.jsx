import React, { useContext, useEffect, useState } from "react";
import { DarkModeContext } from "../../../theme/DarkModeContext";


import OperatorsList from "../../../tables/OperatorsList";
import { useDispatch, useSelector } from "react-redux";
import useFetchOperators from "../../../services/useFetchOpertaors";
import PageHeader from "../../../components/PageHeader";

const Operators = () => {
  const { darkMode } = useContext(DarkModeContext);

  const { users,totalPages, totalElements } = useSelector(state => state.users);
  const { userInfo, } = useSelector((state) => state.user);
  const [pageNumber, setPageNumber] = useState(0);
  useFetchOperators({userInfo,pageNumber})
  return (
    <div className="relative min-h-screen overflow-hidden bg-gray-100">
      {!darkMode && <div className="triangle-half absolute inset-0 z-0" />}

      <div
        className={`relative z-10 transition-colors duration-300 p-4 md:p-6 lg:p-8 ${darkMode
            ? "bg-gradient-to-br from-blue-950 to-blue-700 text-white"
            : ""
          }`}
      >

        
         <PageHeader
          
          title="All Operators list"
           paths={[
            { label: "Dashboard", to: "/dashboard" },
            { label: "Organization", to: "/dashboard/organization" },
            { label: "Operators" },
          ]}
        />
        

    
        <section className="mt-8">
          <OperatorsList
          totalPages={totalPages}
          totalElements={totalElements}
           operators={users} />
        </section>
      </div>
    </div>
  );
};

export default Operators;
