import React, { useContext, useEffect } from 'react';
import { FaUserFriends } from 'react-icons/fa';
import { useDispatch, useSelector } from 'react-redux';
import { getVisibleOrganizationsByOrgType } from '../../../hooks/organizationThunks';
import OrgSelectBox from '../../../components/inputs/MUI/OrgSelectBox';
import { DarkModeContext } from '../../../theme/DarkModeContext';

const UpdateCpoInformation = ({ formData, setFormData, isEditable, isEditableByRole }) => {
   const { darkMode } = useContext(DarkModeContext);
 const dispatch = useDispatch();
  const { userInfo } = useSelector((state) => state.user);
  const visibleOrganizations = useSelector(
    (state) => state.organization?.visibleOrganizationsByOrgType || []
  );

  const role = userInfo?.jwtRoles || [];
  const adminId = userInfo?.userId;
  const pesId = userInfo?.pesId;
  const orgId = userInfo?.orgId;

  useEffect(() => {
    if (
      formData.orgType?.toUpperCase() === 'CPO' &&
      (role.includes('SUPER_ADMIN') || role.includes('ADMIN'))
    ) {
      dispatch(
        getVisibleOrganizationsByOrgType({
          pesId,
          adminId,
          orgId,
          orgType: 'CPO',
        })
      );
    }
  }, [formData.orgType, role, pesId, adminId, orgId, dispatch]);

  const handleCpoChange = (e) => {
    const selectedId = e.target.value;
    const selectedOrg = visibleOrganizations.find((org) => org.orgId === selectedId);
    setFormData((prev) => ({
      ...prev,
      cpoId: selectedId,
      cpo: selectedOrg?.orgName || selectedOrg?.organisation || '',
    }));
  };

  return (
    <div
      className={`mt-4 p-6 shadow space-y-6 transition-colors duration-300 ${
        darkMode ? 'bg-gradient-to-br from-blue-950 to-blue-800 text-white' : 'bg-white t-1'
      }`}
    >
      <div className="flex items-center gap-2 t-1">
        <FaUserFriends size={25} />
        <h2 className=" font-semibold">CPO Information</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <OrgSelectBox
          name="cpoId"
          label="Select CPO"
          orgType="CPO"
          organizations={visibleOrganizations}
          value={formData.cpoId}
          onChange={handleCpoChange}
          disabled={!(isEditable && isEditableByRole)}
        />
      </div>
    </div>
  );
};

export default UpdateCpoInformation;
