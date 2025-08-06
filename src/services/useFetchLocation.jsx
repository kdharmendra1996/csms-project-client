// import React, { useEffect } from 'react'
// import { useDispatch } from 'react-redux';
// import { getAllLocation, getAllLocations, getAllLocationsByRole, getLocationsByAdmin, getLocationsByOrgAndAdmin } from '../hooks/locationThunks';

// const useFetchLocation = ({ userInfo, pageNumber = 0, pageSize = 10 }) => {
//     const dispatch = useDispatch();

//   useEffect(() => {
//      const fetchLocations = async () => {
//        if (!userInfo?.pesId) return; 
 
//        const role = userInfo?.roles;
//         console.log("user role",userInfo?.roles)
//        try {
//          if (role === "SUPER_ADMIN") {
//            dispatch(getAllLocation({ pesId: userInfo.pesId, page: pageNumber, size: pageSize }));
//          } else if (role === "ADMIN") {
//            dispatch(getLocationsByAdmin({
//              pesId: userInfo.pesId,
//              adminId: userInfo.userId,
//              page: pageNumber,
//              size: pageSize,
//            }));
//          } else {
//            dispatch(getLocationsByOrgAndAdmin({
//              pesId: userInfo.pesId,
//              adminId: userInfo.adminId,
//              orgId: userInfo.orgId,
//              page: pageNumber,
//              size: pageSize,
//            }));

//            dispatch(getAllLocationsByRole({page: pageNumber, size: pageSize }));
//          }
//        } catch (error) {
//          console.error("Failed to fetch locations:", error);
//        }
//      };
 
//      fetchLocations();
//    }, [dispatch, userInfo]);
// }

// export default useFetchLocation

import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import {
  getAllLocation,
  getLocationsByAdmin,
  getLocationsByOrgAndAdmin,
  getAllLocationsByRole,
} from '../hooks/locationThunks';

const useFetchLocation = ({ userInfo, pageNumber = 0, pageSize = 10 }) => {
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchLocations = async () => {
      if (!userInfo?.pesId) return;

      const role = userInfo?.roles?.toUpperCase?.(); // Ensure string and uppercase

      try {
        if (role === 'SUPER_ADMIN') {
          dispatch(getAllLocation({ pesId: userInfo.pesId, page: pageNumber, size: pageSize }));
        } else if (role === 'ADMIN') {
          dispatch(getLocationsByAdmin({
            pesId: userInfo.pesId,
            adminId: userInfo.userId,
            page: pageNumber,
            size: pageSize,
          }));
        } else if (['VENDOR', 'SUPPORT', 'LCP'].includes(role)) {
          dispatch(getAllLocationsByRole({ page: pageNumber, size: pageSize }));
        } else {
          dispatch(getLocationsByOrgAndAdmin({
            pesId: userInfo.pesId,
            adminId: userInfo.adminId,
            orgId: userInfo.orgId,
            page: pageNumber,
            size: pageSize,
          }));
        }
      } catch (error) {
        console.error('Failed to fetch locations:', error);
      }
    };

    fetchLocations();
  }, [dispatch, userInfo, pageNumber, pageSize]);
};

export default useFetchLocation;
