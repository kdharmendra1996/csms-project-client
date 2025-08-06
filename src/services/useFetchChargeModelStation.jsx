import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import {
  fetchChargeStationModelsPaged,
  fetchChargeModelsByAdminId,
  fetchChargeModelsByPesId,
} from '../hooks/chargeStationModelSlice'; 

const useFetchChargeModelStation = ({ userInfo, pageNumber = 0, pageSize = 10 }) => {
  const dispatch = useDispatch();

  useEffect(() => {
    if (!userInfo?.pesId) return;

    const { pesId, userId, jwtRoles = [] } = userInfo;
    const normalizedRoles = jwtRoles.map((role) => role.replace('ROLE_', ''));

    if (normalizedRoles.includes('SUPER_ADMIN')) {
      dispatch(fetchChargeStationModelsPaged({ page: pageNumber, size: pageSize }));
    } else if (normalizedRoles.includes('ADMIN')) {
      dispatch(fetchChargeModelsByAdminId({ pesId, createdBy: userId, page: pageNumber, size: pageSize }));
    } else {
      dispatch(fetchChargeModelsByPesId({ pesId, page: pageNumber, size: pageSize }));
    }
  }, [dispatch, userInfo, pageNumber, pageSize]);
};

export default useFetchChargeModelStation;
