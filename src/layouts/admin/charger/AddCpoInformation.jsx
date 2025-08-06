import React, { useContext } from 'react';
import { FaUserFriends } from 'react-icons/fa';
import OrgSelectBox from '../../../components/inputs/MUI/OrgSelectBox';
import { DarkModeContext } from '../../../theme/DarkModeContext';
import useFetchCpoService from '../../../services/FetchCpoService';

const AddCpoInformation = ({ orgType, cpoId, setFormData }) => {
  const { darkMode } = useContext(DarkModeContext);

  const isCpoType = orgType?.toUpperCase() === 'CPO';
  const { visibleOrganizations } = useFetchCpoService({ orgType: 'CPO', enabled: isCpoType });

  if (!isCpoType) return null; // Don't show anything if orgType !== CPO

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
      className={`mt-4 p-6 rounded-lg shadow space-y-6 transition-colors duration-300 ${
        darkMode
          ? 'bg-gradient-to-br from-blue-950 to-blue-800 text-white'
          : 'bg-white text-gray-900 border border-gray-200'
      }`}
    >
      <div className="flex items-center gap-2">
        <div className={`p-2 rounded-lg ${darkMode ? 'bg-blue-800' : 'bg-green-50'}`}>
          <FaUserFriends className="text-green-600" size={25} />
        </div>
        <h2 className="font-semibold text-black">CPO Information</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <OrgSelectBox
          name="cpoId"
          label="Charger Point Operator (CPO)"
          orgType="CPO"
          organizations={visibleOrganizations}
          value={cpoId}
          onChange={handleCpoChange}
        />
      </div>
    </div>
  );
};

export default AddCpoInformation;
