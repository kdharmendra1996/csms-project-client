import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import {
  fetchAllChargersPaged,
  fetchChargersByOrgIdPaged,
} from '../hooks/chargerThunkd'; // adjust path as per your project


/**
 * Custom hook to fetch charger bundles based on user role and filters.
 *
 * @param {Object} params
 * @param {Object} params.userInfo - The current logged-in user info object.
 * @param {number} [params.pageNumber=0] - Pagination page number.
 * @param {number} [params.pageSize=10] - Pagination size.
 * @param {string} [params.locationId] - Optional filter by location ID.
 * @param {string} [params.orgId] - Optional organization ID (used by SUPER_ADMIN).
 */
const useFetchChargeStation = ({
  userInfo,
  pageNumber = 0,
  pageSize = 10,
  orgId,
}) => {
  const dispatch = useDispatch();

 useEffect(() => {
  if (!userInfo?.pesId) return;

  const normalizedRoles = (userInfo.jwtRoles || []).map((role) =>
    role.replace('ROLE_', '')
  );

  if (normalizedRoles.includes('SUPER_ADMIN')) {
    if (orgId) {
      dispatch(fetchChargersByOrgIdPaged(orgId, pageNumber, pageSize));
    } else {
      dispatch(fetchAllChargersPaged(pageNumber, pageSize)); // ✅ correct for super admin
    }
  } else if (normalizedRoles.includes('ADMIN')) {
   dispatch(fetchAllChargersPaged(pageNumber, pageSize)); // ✅ correct for admin (org-bound)
  } else {
    // Optional: handle other roles (e.g., normal users)
    //dispatch(fetchChargersPaged(pageNumber, pageSize)); // or show empty/fallback
    dispatch(fetchAllChargersPaged(pageNumber, pageSize)); 
  }
}, [dispatch, userInfo, pageNumber, pageSize, orgId]);

};

export default useFetchChargeStation;
