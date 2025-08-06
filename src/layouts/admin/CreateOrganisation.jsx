

import React, { Fragment, useContext, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

import { FaBuilding, FaRegAddressCard } from "react-icons/fa";
import { MdBuild, MdContacts } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import Breadcrumb from "../../components/Breadcrumb";
import { DarkModeContext } from "../../theme/DarkModeContext";
import FileInputWithPreview from "./common/FileInputWithPreview";
import Accordion from "../../components/Accordion/Accordion";
import FloatInput from "../../components/inputs/MUI/FloatInput";
import FloatingSelect from "../../components/inputs/MUI/FloatingSelect";
import FloatingDateInput from "../../components/inputs/MUI/FloatingDateInput";
import CustomButton from "../../components/CustomButton";

import { createOrgByAdmin, createOrgBySuperAdmin } from "../../hooks/organizationThunks";
import { orgnizationSchema } from "../../validations/validationSchema";
import AddressSection from "../../components/AddressSection";
import OrgSelectBox from "../../components/inputs/MUI/OrgSelectBox";
import useFetchCpoService from "../../services/FetchCpoService";
import PageHeader from "../../components/PageHeader";


const CreateOrganisation = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { darkMode } = useContext(DarkModeContext);
  const { userInfo, loading } = useSelector((state) => state.user);
  const userRole = userInfo?.roles;

  const [selectedFile, setSelectedFile] = useState(null);
  const [isPersonAccordionOpen, setIsPersonAccordionOpen] = useState(false);
  const [isAddressAccordionOpen, setIsAddressAccordionOpen] = useState(false);
 


  const {
    control,
    handleSubmit,
    setValue,
     watch,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(orgnizationSchema),
    context: { isAddressAccordionOpen }, // passed for conditional validation
    defaultValues: {
      orgUniqueShortName: "",
      orgShortCode: "",
      orgName: "",
      gstNumber: "",
      orgType: "",
      status: "",
      serviceCharge: "",
      agreementDate: "",
      contactPerson: "",
      phoneNumber: "",
      uniqueNumber: "",
      email: "",
      destination: "",
      addressLine1: "",
      addressLine2: "",
      landmark: "",
      city: "",
      state: "",
      pinCode: "",
      country: "",
      what3Words: "",
    },
  });

  const statusOptions = [
    { label: "Active", value: "ACTIVE" },
    { label: "Inactive", value: "INACTIVE" },
    { label: "Pending", value: "PENDING" },
    { label: "Suspended", value: "SUSPENDED" },
  ];

  const fullOrgTypeOptions = [
    { label: "Government", value: "GOVERNMENT" },
    { label: "Private", value: "PRIVATE" },
    { label: "Factory", value: "FACTORY" },
    { label: "Residential", value: "RESIDENTIAL" },
    { label: "Commercial", value: "COMMERCIAL" },
    { label: "CPO", value: "CPO" },
    { label: "EMSP", value: "EMSP" },
    { label: "LCP", value: "LCP" },
    { label: "DCP", value: "DCP" },
    { label: "Vendor", value: "VENDOR" },
  ];

  const orgTypeOptions = fullOrgTypeOptions.filter((opt) => {
    if (userRole === "SUPER_ADMIN") return ["CPO", "LCP", "VENDOR"].includes(opt.value);
    if (userRole === "ADMIN") return ["LCP", "VENDOR", "FACTORY", "EMSP", "RESIDENTIAL", "COMMERCIAL"].includes(opt.value);
    return false;
  });


 const { visibleOrganizations } = useFetchCpoService({
  orgType: "CPO",
  enabled: true,
});


  const onSubmit = async (data) => {
    const normalizedData = {
      ...data,
      orgType: data.orgType?.toUpperCase(),
      serviceCharge: parseFloat(data.serviceCharge) || 0,
    };

    const payload = {
      pesId: userInfo?.pesId,
      dto: normalizedData,
      selectedFile,
      ...(userRole === "SUPER_ADMIN" ? { adminId: userInfo?.userId } : { createdBy: userInfo?.userId }),
    };

    try {
      const action = userRole === "SUPER_ADMIN" ? createOrgBySuperAdmin : createOrgByAdmin;
      await dispatch(action(payload)).unwrap();
      toast.success("Organization created successfully!");
      reset();
      setSelectedFile(null);
      navigate("/dashboard/organisation");
    } catch (err) {
      toast.error(err?.message || "Failed to create organization.");
    }
  };

  return (
    <Fragment>
      <div className="relative min-h-screen overflow-hidden">
        {!darkMode && <div className="triangle-half absolute inset-0 z-0" />}
        <div className={`relative z-10 p-4 md:p-6 lg:p-8 ${darkMode ? "bg-gradient-to-br from-blue-950 to-blue-700 text-white" : ""}`}>
        <PageHeader
  icon={FaBuilding}
  title="Add Organization"
  paths={[
    { label: 'Dashboard', to: '/dashboard' },
    { label: 'Organisation' },
    { label: 'Add' }
  ]}
/>
          
          <div className="relative py-10 px-6 md:px-12 bg-green-600 rounded-0 overflow-hidden">
            <div
  className={`absolute inset-0 clip-path-custom ${
    darkMode ? "bg-blue-800" : "bg-gray-100"
  }`}
  aria-hidden="true"
/>

            <form onSubmit={handleSubmit(onSubmit)} className="p-1 space-y-4 relative">
              {/* Main Info */}
               <div className={`flex bg-white p-6 rounded shadow gap-6 flex-wrap md:flex-nowrap
                ${
        darkMode
          ? "bg-gradient-to-br from-blue-950 to-blue-700 text-gray-200"
          : "bg-white text-black"
      }
                `}>
    {/* Image Container (Fixed Width) */}
    <div className="w-[250px] flex-shrink-0">
      <img
        src="/logo.png"
        width="250"
        height="250"
        alt="Hacker Illustration"
        className="object-cover w-full h-full rounded"
      />
    </div>
              <div
              className={`flex-grow grid grid-cols-1 md:grid-cols-3 gap-6 `}
              >
                <FileInputWithPreview label="Organization Logo" name="orgLogoUrl" onFileSelect={setSelectedFile} />

                <Controller name="orgUniqueShortName" control={control} render={({ field }) => (
                  <FloatInput label="Unique Org Short Name" {...field} error={!!errors.orgUniqueShortName} errorMessage={errors.orgUniqueShortName?.message} maxLength={20} />
                )} />

                <Controller name="orgShortCode" control={control} render={({ field }) => (
                  <FloatInput label="Short Code" {...field} error={!!errors.orgShortCode} errorMessage={errors.orgShortCode?.message} maxLength={8} />
                )} />

                <Controller name="orgName" control={control} render={({ field }) => (
                  <FloatInput label="Organisation Name" {...field} error={!!errors.orgName} errorMessage={errors.orgName?.message} />
                )} />

                <Controller name="uniqueNumber" control={control} render={({ field }) => (
                  <FloatInput label="Company Identification Number" {...field} />
                )} />

                <Controller name="gstNumber" control={control} render={({ field }) => (
                  <FloatInput label="GST Number" {...field} />
                )} />

                <Controller name="orgType" control={control} render={({ field }) => (
                  <FloatingSelect label="Type" {...field} options={orgTypeOptions} error={!!errors.orgType} errorMessage={errors.orgType?.message} />
                )} />

                <Controller name="status" control={control} render={({ field }) => (
                  <FloatingSelect label="Status" {...field} options={statusOptions} error={!!errors.status} errorMessage={errors.status?.message} />
                )} />

<div className="md:col-span-1">
  <Controller
    name="cpoId"
    control={control}
    render={({ field, fieldState }) => (
      <OrgSelectBox
        label="Select CPO"
        name="cpoId"
        orgType="CPO"
        organizations={visibleOrganizations}
        value={field.value}
        onChange={field.onChange}
        error={!!fieldState.error}
        errorMessage={fieldState.error?.message}
      />
    )}
  />
</div>




                <Controller name="serviceCharge" control={control} render={({ field }) => (
                  <FloatInput label="CPO Charge per Station (₹)" type="number" {...field} error={!!errors.serviceCharge} errorMessage={errors.serviceCharge?.message} />
                )} />

                <Controller name="agreementDate" control={control} render={({ field }) => (
                  <FloatingDateInput label="Agreement Date" {...field} />
                )} />
              </div>
</div>
              {/* Primary Contact */}
              <Accordion isOpen={isPersonAccordionOpen} toggle={() => setIsPersonAccordionOpen(!isPersonAccordionOpen)} icon={<MdContacts />} title="Primary Contact">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <Controller name="contactPerson" control={control} render={({ field }) => (
                    <FloatInput label="Person Name" {...field} />
                  )} />
                  <Controller name="phoneNumber" control={control} render={({ field }) => (
                    <FloatInput label="Phone Number" {...field} error={!!errors.phoneNumber} errorMessage={errors.phoneNumber?.message} />
                  )} />
                  <Controller name="email" control={control} render={({ field }) => (
                    <FloatInput label="Email ID" {...field} error={!!errors.email} errorMessage={errors.email?.message} />
                  )} />
                  <Controller name="destination" control={control} render={({ field }) => (
                    <FloatInput label="Destination" {...field} />
                  )} />
                </div>
              </Accordion>

            
<AddressSection
  control={control}
  errors={errors}
  setValue={setValue}
  isAddressAccordionOpen={isAddressAccordionOpen}
  setIsAddressAccordionOpen={setIsAddressAccordionOpen}
/>

              <div className="flex justify-end space-x-3">
                <CustomButton type="submit" color="success" disabled={loading}>{loading ? "Creating..." : "Create"}</CustomButton>
                <CustomButton type="button" color="warning" onClick={() => navigate("/dashboard/organisation")}>Cancel</CustomButton>
              </div>
            </form>
          </div>
        </div>
      </div>
    </Fragment>
  );
};

export default CreateOrganisation;
