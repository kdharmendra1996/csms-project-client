import React, { Fragment, useContext } from "react";
import { DarkModeContext } from "../../theme/DarkModeContext";
import Breadcrumb from "../../components/Breadcrumb";
import ConnectorTypeList from "./ConnectorTypeList";
import PageHeader from "../../components/PageHeader";

const ConnectorType = () => {
    const { darkMode } = useContext(DarkModeContext);

    return (
        <Fragment>
            <div className="relative min-h-screen overflow-hidden bg-gray-100">
                {!darkMode && <div className="triangle-half absolute inset-0 z-0" />}

                <div
                    className={`relative z-10 transition-colors duration-300 p-4 md:p-6 lg:p-8 ${darkMode
                            ? "bg-gradient-to-br from-blue-950 to-blue-700 text-white"
                            : ""
                        }`}
                >
                   
<PageHeader           
            title=" Connector Type Overview"
 paths={[
                            { label: "Dashboard", to: "/dashboard" },
                            { label: "Static Data", to: "/dashboard/connector-type" },
                            { label: "Connector Type" },
                        ]} />


                    {/* <Tariff /> */}

                    <section className="mt-10">
                        <h2 className="text-xl font-semibold mb-2">Available Connector</h2>
                        <ConnectorTypeList />
                    </section>
                </div>
            </div>
        </Fragment>
    );
};

export default ConnectorType;
