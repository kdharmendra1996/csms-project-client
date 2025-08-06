import React, { useContext } from "react";
import { DarkModeContext } from "../theme/DarkModeContext";
import MemberList from "../tables/MemberList";
import PageHeader from "../components/PageHeader";

function Member() {
  const { darkMode } = useContext(DarkModeContext);

  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Background triangle for light mode */}
      {!darkMode && <div className="triangle-half absolute inset-0 z-0" />}

      {/* Main content container */}
      <div
        className={`relative z-10 transition-colors duration-300 p-4 md:p-6 lg:p-8 ${
          darkMode
            ? "bg-gradient-to-br from-blue-950 to-blue-700 text-white"
            : ""
        }`}
      >
       
 <PageHeader           
            title=" All member list"
            paths={[
            { label: "Dashboard", to: "/dashboard" },
            { label: "Member", to: "/dashboard/member" },
            { label: "List" },
          ]}      
            />
       
        {/* Charge session list table */}
        <section className="w-full mt-4">
          <MemberList />
        </section>
      </div>
    </section>
  );
}

export default Member;
