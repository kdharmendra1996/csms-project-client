import { useEffect } from "react";
import { useDispatch } from "react-redux";
import {
  getOrganizationsByPesIdPaged,
  getOrganizationsVisibleToAdmin,
} from "../hooks/organizationThunks";

const useFetchOrganizations = ({ userInfo, pageNumber = 0, pageSize = 10 }) => {
  const dispatch = useDispatch();

  useEffect(() => {
    if (!userInfo?.pesId) return;

    const { roles, pesId, userId } = userInfo;
    const isSuperAdmin = roles?.includes("SUPER_ADMIN");
    const isAdmin = roles?.includes("ADMIN");

    if (isSuperAdmin) {
      console.log("Dispatching getOrganizationsByPesIdPaged");
      dispatch(getOrganizationsByPesIdPaged({ pesId, page: pageNumber, size: pageSize }));
    } else if (isAdmin) {
      console.log("Dispatching getOrganizationsVisibleToAdmin");
      dispatch(getOrganizationsVisibleToAdmin({
        pesId,
        adminId: userId,
        page: pageNumber,
        size: pageSize
      }));
    }
  }, [dispatch, userInfo, pageNumber, pageSize]);
};

export default useFetchOrganizations;
