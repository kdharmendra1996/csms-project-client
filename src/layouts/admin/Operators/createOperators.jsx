import React, { useContext, useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import {
  Typography,
  Checkbox,
  FormControlLabel,
  Box,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import { DarkModeContext } from "../../../theme/DarkModeContext";
import { createUserWithOrg } from "../../../hooks/userActions";
import {
  fetchOrgSummaries,
  getOrganizationsByAdminIdPaged,
  getOrganizationsVisibleToAdmin,
} from "../../../hooks/organizationThunks";

import FloatInput from "../../../components/inputs/MUI/FloatInput";
import FloatingSelect from "../../../components/inputs/MUI/FloatingSelect";
import CustomSelectField from "../../../components/inputs/MUI/CustomSelectField";
import Breadcrumb from "../../../components/Breadcrumb";
import CustomButton from "../../../components/CustomButton";
import { operatorSchema } from "../../../validations/validationSchema";
import { FaUser } from "react-icons/fa";
import { FaUserPlus } from "react-icons/fa6";
import PageHeader from "../../../components/PageHeader";

const CreateOperators = () => {
  

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { darkMode } = useContext(DarkModeContext);
  const { userInfo, loading } = useSelector((state) => state.user);
  const { organizations } = useSelector((state) => state.organization);

  const userRole = userInfo?.jwtRoles || [];
  const pesId = userInfo?.pesId;
  const adminId = userInfo?.userId;

  const [setPassword, setSetPassword] = useState(false);
  const [orgType, setOrgType] = useState("");
  const [additionalOrgId, setAdditionalOrgId] = useState("");

  const {
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(operatorSchema),
    context: { setPassword },
    mode: "onBlur",
  });
const watchRole = watch("role");
  const watchOrg = watch("organization");
useEffect(() => {
  if (watchRole === "EMSP") {
    setValue("organization", ""); // Clear org
    setValue("orgType", ""); // Clear orgType
    setOrgType(""); // Clear local state
  }
}, [watchRole, setValue]);

  useEffect(() => {
    if (!pesId || !adminId) return;

    if (userRole.includes("SUPER_ADMIN")) {
      dispatch(fetchOrgSummaries());
    } else if (userRole.includes("ADMIN")) {
      // dispatch(
      //   getOrganizationsByAdminIdPaged({
      //     pesId,
      //     adminId,
      //     page: 0,
      //     size: 100,
      //   })

        
      // );
      dispatch(getOrganizationsVisibleToAdmin({ pesId,
            adminId,
            orgId: userInfo.orgId, pageNumber: 0,
                  pageSize: 10,}))
    }
  }, [pesId, adminId, userRole, dispatch]);

  useEffect(() => {
    const selectedOrg = organizations.find((org) => org.orgId === watchOrg);
    if (selectedOrg) {
      setOrgType(selectedOrg.orgType);
      setValue("orgType", selectedOrg.orgType);

      if (userRole.includes("SUPER_ADMIN") && selectedOrg.orgType === "CPO") {
        const emspOrg = organizations.find((org) => org.orgType === "EMSP");
        setAdditionalOrgId(emspOrg?.orgId || "");
      } else {
        setAdditionalOrgId("");
      }
    }
  }, [watchOrg, organizations, userRole, setValue]);

  const getRoleOptions = () => {
    if (userRole.includes("SUPER_ADMIN")) {
      return ["ADMIN", "OPERATOR", "MANAGER", "VENDOR", "LCP"];
    } else if (userRole.includes("ADMIN")) {
      return ["OPERATOR", "MANAGER", "VIEWER", "LCP", "VENDOR","SUPPORT"];
    }
    return [];
  };
   const isAdminOrSuperAdmin = userRole.includes("ADMIN") || userRole.includes("SUPER_ADMIN");
   
  
  const filteredOrganizations = organizations
  .filter((org) => {
    if (userRole.includes("ADMIN") && org.orgType === "CPO") {
      return false;
    }
    if (org.orgType === "PES") {
      return false;
    }
    return true;
  })
  .map((org) => ({
    orgId: org.orgId,
    orgName: org.orgName,
  }));


  const onSubmit = async (data) => {
    // const orgIdToSend = additionalOrgId
    //   ? `${data.organization},${additionalOrgId}`
    //   : data.organization;
  //    const selectedOrg = organizations.find(
  //   (org) => org.orgId === data.organization
  // );
const orgIdToSend = data.organization;
    const payload = {
      ...data,
      orgId: orgIdToSend,
      // orgName: selectedOrg?.orgName || "",
      password: setPassword ? data.password : undefined,
    };

    try {
      await dispatch(
        createUserWithOrg({
          pesId,
          adminId,
          orgId: orgIdToSend,
          json: payload,
        })
      );
      navigate("/dashboard/operators");
    } catch (error) {
      toast.error("Failed to create operator");
    }
  };

  return (
    <div className="relative min-h-screen">
      {!darkMode && <div className="triangle-half absolute inset-0 z-0" />}
      <div
        className={`relative z-10 p-4 md:p-6 lg:p-8 ${
          darkMode
            ? "bg-gradient-to-br from-blue-950 to-blue-700 text-white"
            : ""
        }`}
      >
        

  <PageHeader
  icon={FaUserPlus}
  title="Add New Operators"
 paths={[
            { label: "Dashboard", to: "/dashboard" },
            { label: "Create Operators" },
          ]}
/>
       <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 relative">
  <div className={`flex bg-white p-6 rounded shadow gap-6 flex-wrap md:flex-nowrap
                ${
        darkMode
          ? "bg-gradient-to-br from-blue-950 to-blue-700 text-gray-200"
          : "bg-white text-black"
      }
                `}
                >
    {/* Image Container (Fixed Width) */}
    <div className="w-[250px] flex-shrink-0">
      <img
        src="/hacker.png"
        width="250"
        height="250"
        alt="Hacker Illustration"
        className="object-cover w-full h-full rounded"
      />
    </div>

    {/* Form Content (Flexible) */}
    <div
      className={`flex-grow grid grid-cols-1 md:grid-cols-3 gap-6`}
    >
      {/* Organization */}
      <Controller
        name="organization"
        control={control}
        render={({ field }) => (
          // <CustomSelectField
          //   {...field}
          //   label="Organization"
          //   onChange={(e) => field.onChange(e.target.value)}
          //   options={filteredOrganizations}
          //   error={errors.organization?.message}
          // />
          <CustomSelectField
  {...field}
  label="Organization"
  onChange={(e) => field.onChange(e.target.value)}
  options={filteredOrganizations}
  error={errors.organization?.message}
  disabled={watchRole === "EMSP"} // Disable when EMSP is selected
/>

        )}
      />

      {/* Org Type */}
      <FloatInput
        label="Org Type"
        name="orgType"
        value={orgType}
        disabled
        sx={{
          "& .MuiOutlinedInput-root.Mui-disabled": {
            backgroundColor: darkMode ? "#1e293b" : "#f3f4f6",
          },
          "& .Mui-disabled": {
            color: darkMode ? "#cbd5e1" : "#4b5563",
          },
        }}
      />

      {/* Role */}
      <Controller
        name="role"
        control={control}
        render={({ field }) => (
          <FloatingSelect
            {...field}
            label="Role"
            options={getRoleOptions()}
            error={errors.role?.message}
            errorMessage={errors.role?.message}
          />
        )}
      />

      {/* Basic Inputs */}
      {["firstName", "lastName", "email", "phoneNumber"].map((field) => (
        <Controller
          key={field}
          name={field}
          control={control}
          render={({ field: inputField }) => (
            <FloatInput
              {...inputField}
              label={field.replace(/([A-Z])/g, " $1")}
              error={!!errors[field]}
              errorMessage={errors[field]?.message}
              maxLength={
                field === "email" ? 50 :
                field === "phoneNumber" ? 15 : 30
              }
            />
          )}
        />
      ))}

      {/* Set Password Checkbox */}
      <div className="col-span-full mt-2">
        <FormControlLabel
          control={
            <Checkbox
              checked={setPassword}
              onChange={(e) => setSetPassword(e.target.checked)}
              name="setPassword"
              sx={{
                color: "green",
                "&.Mui-checked": {
                  color: "green",
                },
                "& .MuiSvgIcon-root": {
                  fontSize: 18,
                },
              }}
            />
          }
          label="Set Password"
          sx={{
            "& .MuiFormControlLabel-label": { fontSize: "0.875rem" },
          }}
        />
      </div>

      {/* Password Input (Optional) */}
      {setPassword && (
        <Controller
          name="password"
          control={control}
          render={({ field }) => (
            <Box className="col-span-full md:w-1/2">
              <FloatInput
                {...field}
                label="Password"
                type="password"
                error={!!errors.password}
                errorMessage={errors.password?.message}
              />
            </Box>
          )}
        />
      )}

      {/* Submit + Cancel Buttons */}
      <div className="col-span-full flex justify-end space-x-3 pt-4">
        <CustomButton type="submit" color="success" disabled={loading}>
          {loading ? "Creating..." : "Create"}
        </CustomButton>
        <CustomButton
          type="button"
          color="warning"
          onClick={() => navigate("/dashboard/operators")}
        >
          Cancel
        </CustomButton>
      </div>
    </div>
  </div>
</form>

      </div>
    </div>

    
  );
};

export default CreateOperators;


