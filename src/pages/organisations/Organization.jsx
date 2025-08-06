import React, { Fragment, useContext, useEffect, useState } from "react";
import { DarkModeContext } from "../../theme/DarkModeContext";
import Breadcrumb from "../../components/Breadcrumb";
import OrganizationList from "../../tables/OrganizationsList";
import { useDispatch, useSelector } from "react-redux";
import useFetchOrganizations from "../../services/useFetchOrganizations";
import PageHeader from "../../components/PageHeader";


const Organization = () => {
  const { darkMode } = useContext(DarkModeContext);

  const { organizations, totalElements, totalPages } = useSelector(
    (state) => state.organization
  );
  const { userInfo } = useSelector((state) => state.user);

  const [pageNumber, setPageNumber] = useState(0);
  const pageSize = 10;

  useFetchOrganizations({ userInfo, pageNumber });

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
            title=" All Organization list"
           paths={[
              { label: "Dashboard", to: "/dashboard" },
              { label: "Organizations", to: "/dashboard/organization" },
              { label: "Overview" },
            ]}
                   />
         

         

          <section className="mt-8">
            <OrganizationList
              orgs={organizations}
              totalPages={totalPages}
              totalElements={totalElements}
              onPageChangeRequest={setPageNumber}
            />
          </section>
        </div>
      </div>
    </Fragment>
  );
};

export default Organization;
