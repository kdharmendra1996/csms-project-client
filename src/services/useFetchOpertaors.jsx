import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { fetchUsersByAdminPaged, fetchUsersByPesIdPaged } from '../hooks/userActions';


const useFetchOperators = ({ userInfo, pageNumber = 0, pageSize = 10 }) => {
  const dispatch = useDispatch();

  useEffect(() => {
    if (!userInfo?.pesId) return;

    const { pesId, userId, jwtRoles = [] } = userInfo;
    const normalizedRoles = jwtRoles.map((role) => role.replace('ROLE_', ''));

    if (normalizedRoles.includes('SUPER_ADMIN')) {
     dispatch(fetchUsersByPesIdPaged(userInfo.pesId, 0, 10));
    } else if (normalizedRoles.includes('ADMIN')) {
     dispatch(fetchUsersByAdminPaged(userInfo.pesId,userInfo?.userId, 0, 10));
    } 
  }, [dispatch, userInfo, pageNumber, pageSize]);
};

export default useFetchOperators