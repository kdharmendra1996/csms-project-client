// src/hooks/services/FetchCpoService.js
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getVisibleOrganizationsByOrgType } from '../hooks/organizationThunks';


const useFetchCpoService = ({ orgType = 'CPO', enabled = true }) => {
  const dispatch = useDispatch();
  const { userInfo } = useSelector((state) => state?.user);
  const visibleOrganizations = useSelector(
    (state) => state.organization?.visibleOrganizationsByOrgType || []
  );

  const role = userInfo?.jwtRoles || [];
  const adminId = userInfo?.userId;
  const pesId = userInfo?.pesId;
  

useEffect(() => {
  if (
    enabled &&
    orgType?.toUpperCase() === 'CPO' &&
    (role.includes('SUPER_ADMIN') || role.includes('ADMIN')) &&
    pesId && adminId &&
    visibleOrganizations.length === 0
  ) {
    dispatch(getVisibleOrganizationsByOrgType({ pesId, adminId, orgType }));
  }
}, [enabled, orgType, pesId, adminId, role.join(','), dispatch, visibleOrganizations.length]);


  return { visibleOrganizations };
};

export default useFetchCpoService;
