import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getAllOrganizationsPaged, getOrganizationsVisibleToAdmin } from '../hooks/organizationThunks';
import { fetchUsersByAdminPaged, fetchUsersByPesIdPaged, fetchUsersByRolePaged } from '../hooks/userActions';
import { fetchAllChargersPaged, fetchChargersPaged } from '../hooks/chargerThunkd';
import { fetchMemberOverview } from '../hooks/csms/thunk/memberThunks';
import { fetchAllIdTags } from '../hooks/csms/thunk/ocppTagThunk';
import useFetchLocation from './useFetchLocation';

const useDashboardService = () => {
  const dispatch = useDispatch();
  const { userInfo } = useSelector((state) => state.user);

  const [userPage, setUserPage] = useState(0);
  const [userSize, setUserSize] = useState(10);

  const pageNumber = 0;
  const pageSize = 10;

  const firstOrgId = userInfo?.orgId?.split(',')[1];
  const jwtRoles = userInfo?.jwtRoles || [];
  const normalizedRoles = jwtRoles.map((role) => role.replace('ROLE_', ''));

  useEffect(() => {
    const loadDashboardData = () => {
      if (!userInfo?.pesId || normalizedRoles.length === 0) return;

      if (normalizedRoles.includes('SUPER_ADMIN')) {
        dispatch(getAllOrganizationsPaged({ page: pageNumber, size: pageSize }));
        dispatch(fetchUsersByPesIdPaged(userInfo.pesId, pageNumber, pageSize));
        dispatch(fetchChargersPaged(pageNumber, pageSize));
      } else {
        dispatch(getAllOrganizationsPaged({ page: pageNumber, size: pageSize }));
        normalizedRoles.forEach((role) => {
          dispatch(fetchUsersByRolePaged(role, pageNumber, pageSize));
          dispatch(fetchAllChargersPaged(pageNumber, pageSize));
        });
      }

      if (normalizedRoles.includes('ADMIN')) {
        dispatch(fetchUsersByAdminPaged(userInfo.pesId, userInfo.userId, pageNumber, pageSize));
        dispatch(getOrganizationsVisibleToAdmin({
          pesId: userInfo.pesId,
          adminId: userInfo.userId,
          orgId: firstOrgId,
          pageNumber,
          pageSize,
        }));
        dispatch(fetchAllChargersPaged(pageNumber, pageSize));
      } else {
        dispatch(fetchAllChargersPaged(pageNumber, pageSize));
      }
    };

    loadDashboardData();
  }, [userInfo?.pesId, userInfo?.userId, userInfo?.jwtRoles, dispatch]);

  useFetchLocation({ userInfo, pageNumber });

  useEffect(() => {
    dispatch(fetchMemberOverview({ page: userPage, size: userSize }));
  }, [dispatch, userPage, userSize]);

  useEffect(() => {
    dispatch(fetchAllIdTags());
  }, [dispatch]);

  // Optional: return any state or helper functions
  return { userPage, setUserPage, userSize, setUserSize };
};

export default useDashboardService;
