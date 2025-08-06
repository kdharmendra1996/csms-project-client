import React, { Fragment, useContext, useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { fetchTariffById } from '../../hooks/tariffActions';
import { DarkModeContext } from '../../theme/DarkModeContext';
import Breadcrumb from '../../components/Breadcrumb';
import UpdatedTarrifForm from './UpdatedTarrifForm';
import { fetchOrgSummaries, getOrganizationsByAdminIdPaged } from '../../hooks/organizationThunks';
import { FaBuilding } from 'react-icons/fa';
import EditButton from '../../components/EditButton';

const UpdatedTarrif = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { tariff, loading } = useSelector((state) => state.tariff);

  const { darkMode } = useContext(DarkModeContext);
  const { userInfo } = useSelector((state) => state.user);
  const { organizations } = useSelector((state) => state.organization);

  const userRole = userInfo?.jwtRoles || [];
  const pesId = userInfo?.pesId;
  const adminId = userInfo?.userId;

  const [isEditable, setIsEditable] = useState(false);
  
    const userRoles = userInfo?.jwtRoles || [];
    const isEditableByRole = userRoles.includes("SUPER_ADMIN") || userRoles.includes("ADMIN");
  

  useEffect(() => {
    dispatch(fetchTariffById(id));
  }, [id, dispatch]);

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
          <Breadcrumb
            paths={[
              { label: "Dashboard", to: "/dashboard" },
              { label: "Tariffs", to: "/dashboard/tariff" },
              { label: "Update Tariff" },
            ]}
          />

          <div className="mt-8 mb-8">
           

            <div className="flex justify-between items-center mb-6">
                          <div className="flex items-center gap-2">
                            <FaBuilding size={18} />
                            <h3 className="text-lg font-semibold">Update Tariff Information</h3>
                          </div>
            
                          {isEditableByRole && !isEditable && (
                            <EditButton
                              type="button"
                              color="success"
                              onClick={() => setIsEditable(true)}
                            >
                              Edit Organization
                            </EditButton>
                          )}
                        </div>
          </div>

          <div className="relative py-10 px-6 md:px-12 bg-green-600 overflow-hidden">
            <div className="absolute inset-0 bg-gray-100 clip-path-custom" aria-hidden="true" />

            {!tariff ? (
              <p className="text-gray-700 text-sm">Loading tariff details...</p>
            ) : (
              <UpdatedTarrifForm 
              isEditable={isEditable}
                setIsEditable={setIsEditable}
                isEditableByRole={isEditableByRole}
                userRoles={userRoles}
              organizations={organizations} tariff={tariff} />
            )}
          </div>
        </div>
      </div>
    </Fragment>
  );
};

export default UpdatedTarrif;
