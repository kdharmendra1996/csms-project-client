import React, { useContext, useEffect } from 'react'
import { Fragment } from 'react'
import Breadcrumb from '../../../components/Breadcrumb'
import { DarkModeContext } from '../../../theme/DarkModeContext';
import NewTarrifForm from './TarrifForm';
import { useDispatch, useSelector } from 'react-redux';
import { fetchOrgSummaries, getOrganizationsByAdminIdPaged } from '../../../hooks/organizationThunks';
import { TbDeviceLandlinePhone } from 'react-icons/tb';
import PageHeader from '../../../components/PageHeader';
import { FaAd, FaPlus } from 'react-icons/fa';

const CreateTariff = () => {
    
    const dispatch = useDispatch();
  const { darkMode } = useContext(DarkModeContext);

  const { userInfo } = useSelector((state) => state.user);
  const { organizations } = useSelector((state) => state.organization);

  const userRole = userInfo?.jwtRoles || [];
  const pesId = userInfo?.pesId;
  const adminId = userInfo?.userId;
 useEffect(() => {
    if (!pesId || !adminId) return;

    if (userRole.includes("SUPER_ADMIN")) {
      dispatch(fetchOrgSummaries());
    } else if (userRole.includes("ADMIN")) {
      dispatch(getOrganizationsByAdminIdPaged({ pesId, adminId, page: 0, size: 100 }));
    }
  }, [pesId, adminId, userRole, dispatch]);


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
                                            icon={FaPlus}
                                            title="Rate Card Information"
                                        paths={[
                            { label: "Dashboard", to: "/dashboard" },
                            { label: "Locations", to: "/dashboard/locations" },
                            { label: name || "Update" },
                        ]}
                                          />
                    <div className="mt-8 mb-8">
                        
                        
                    </div>
                    <div className="relative py-10 px-6 md:px-12 bg-green-600 overflow-hidden">
                        <div className="absolute inset-0 bg-gray-100 clip-path-custom" aria-hidden="true" />

                        <NewTarrifForm organizations={organizations}/>


                    </div>
                </div>
            </div>
        </Fragment>
    )
}

export default CreateTariff