

import React, { Fragment, useContext, useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

import { MdContacts, MdLocationCity } from "react-icons/md";
import { PiMoneyFill } from "react-icons/pi";
import { FaMapLocationDot } from "react-icons/fa6";

import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import { DarkModeContext } from "../../theme/DarkModeContext";
import { createLocation } from "../../hooks/locationThunks";
import { fetchOrgSummaries, getOrganizationsByAdminIdPaged } from "../../hooks/organizationThunks";

import Breadcrumb from "../../components/Breadcrumb";
import Accordion from "../../components/Accordion/Accordion";
import FloatInput from "../../components/inputs/MUI/FloatInput";
import FloatingSelect, { FloatingMultiSelect } from "../../components/inputs/MUI/FloatingSelect";
import CustomSelectField from "../../components/inputs/MUI/CustomSelectField";
import CustomButton from "../../components/CustomButton";
import { locationSchema } from "../../validations/validationSchema";
import AddressSection2 from "../../components/AddressSection2";
import PageHeader from "../../components/PageHeader";
import useFetchCpoService from "../../services/FetchCpoService";
import OrgSelectBox from "../../components/inputs/MUI/OrgSelectBox";


const CreateLocation = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { darkMode } = useContext(DarkModeContext);
  const { userInfo, loading } = useSelector((state) => state.user);
  const { organizations } = useSelector((state) => state.organization);

  const role = userInfo?.jwtRoles || [];

  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(locationSchema),
    defaultValues: {
      organisation: "",
      locationName: "",
      locUniqueShortName: "",
      shortCode: "",
      type: "",
      locationTags: "",
      status: "",
      amenities: [],
      chargeType: "",
      orgPercentage: "",
      lcpPercentage: "",
      personName: "",
      phoneNumber: "",
      email: "",
      destination: "",
      addressLine1: "",
      addressLine2: "",
      landmark: "",
      city: "",
      state: "",
      country: "",
      pinCode: "",
      what3Words: "",
      latitude: "",
      longitude: "",
    },
  });

  const [isPersonAccordionOpen, setIsPersonAccordionOpen] = useState(false);
  const [isContractAccordionOpen, setIsContractAccordionOpen] = useState(false);
  const [isAddressAccordionOpen, setIsAddressAccordionOpen] = useState(false);
 const { visibleOrganizations } = useFetchCpoService({
  orgType: "CPO",
  enabled: true,
});
  useEffect(() => {
    if (role.includes("ADMIN")) {
      dispatch(getOrganizationsByAdminIdPaged({
        pesId: userInfo?.pesId,
        adminId: userInfo?.userId,
        page: 0,
        size: 100,
      }));
    } else if (role.includes("SUPER_ADMIN")) {
      dispatch(fetchOrgSummaries());
    }
  }, [dispatch, userInfo?.pesId, userInfo?.userId, role]);

  const onSubmit = async (data) => {
    const payload = {
      pesId: userInfo.pesId,
      adminId: userInfo.userId,
      orgId: data.organisation,
      dto: {
        ...data,
        latitude: parseFloat(data.latitude || 0),
        longitude: parseFloat(data.longitude || 0),
        orgPercentage: parseFloat(data.orgPercentage || 0),
        lcpPercentage: parseFloat(data.lcpPercentage || 0),
      },
    };

    try {
      await dispatch(createLocation(payload)).unwrap();
      toast.success("Location created successfully!");
      navigate("/dashboard/location");
    } catch (error) {
      toast.error(error?.message || "Failed to create location.");
    }
  };

  const handleCancel = () => navigate("/dashboard/location");

  const selectOptions = (array) => array.map((val) => ({ label: val, value: val }));

  return (
    <Fragment>
      <div className="relative min-h-screen overflow-hidden">
        {!darkMode && <div className="triangle-half absolute inset-0 z-0" />}
        <div className={`relative z-10 p-4 md:p-6 lg:p-8 ${darkMode ? "bg-gradient-to-br from-blue-950 to-blue-700 text-white" : ""}`}>
        
          <PageHeader
  icon={FaMapLocationDot}
  title="Add Location"
  paths={[
    { label: 'Dashboard', to: '/dashboard' },
    { label: 'Location' },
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
              <div
  className={`grid grid-cols-1 md:grid-cols-3 gap-6 p-6 shadow 
    ${darkMode
      ? "bg-gradient-to-br from-blue-950 to-blue-700 text-white"
      : "bg-white text-black"
    }`}
>

                <Controller
                  name="organisation"
                  control={control}
                  render={({ field }) => (
                    <CustomSelectField
                      label="Organisation"
                      {...field}
                      options={organizations}
                      error={errors.organisation?.message}
                    />
                  )}
                />
                <Controller name="locationName" control={control} render={({ field }) => (
                  <FloatInput label="Location Name" {...field} error={!!errors.locationName} helperText={errors.locationName?.message} />
                )} />
                <Controller name="locUniqueShortName" control={control} render={({ field }) => (
                  <FloatInput label="Unique Short Name" {...field} error={!!errors.locUniqueShortName} helperText={errors.locUniqueShortName?.message} />
                )} />
                <Controller name="shortCode" control={control} render={({ field }) => (
                  <FloatInput label="Short Code" {...field} error={!!errors.shortCode} helperText={errors.shortCode?.message} />
                )} />
                <Controller name="type" control={control} render={({ field }) => (
                  <FloatingSelect label="Type" {...field} options={selectOptions(["Public", "Private", "Government"])} error={!!errors.type} helperText={errors.type?.message} />
                )} />
                <Controller name="locationTags" control={control} render={({ field }) => (
                  <FloatingSelect label="Location Tags" {...field} options={selectOptions(["Tag1", "Tag2"])} />
                )} />
                <Controller name="status" control={control} render={({ field }) => (
                  <FloatingSelect label="Status" {...field} options={selectOptions(["Active", "Inactive", "Pending"])} />
                )} />
                {/* <Controller name="amenities" control={control} render={({ field }) => (
                  <FloatingSelect label="Amenities" {...field} options={selectOptions(["Wi-Fi", "Parking", "Gym"])} />
                )} /> */}
                <Controller
  name="amenities"
  control={control}
  render={({ field }) => (
    <FloatingMultiSelect
      label="Amenities"
      {...field}
      options={["Wi-Fi", "Parking", "Gym", "Restroom"]}
      error={!!errors.amenities}
      errorMessage={errors.amenities?.message}
    />
  )}
/>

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

                <Controller name="chargeType" control={control} render={({ field }) => (
                  <FloatingSelect label="Charge Type" {...field} options={selectOptions(["Free", "Paid", "Subscription"])} />
                )} />
              </div>

              {/* Contract */}
              <Accordion isOpen={isContractAccordionOpen} toggle={() => setIsContractAccordionOpen(!isContractAccordionOpen)} icon={<PiMoneyFill />} title="Contract Information">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <Controller name="orgPercentage" control={control} render={({ field }) => (
                    <FloatInput label="Org Percentage" {...field} error={!!errors.orgPercentage} helperText={errors.orgPercentage?.message} />
                  )} />
                  <Controller name="lcpPercentage" control={control} render={({ field }) => (
                    <FloatInput label="LCP Percentage" {...field} error={!!errors.lcpPercentage} helperText={errors.lcpPercentage?.message} />
                  )} />
                </div>
              </Accordion>

              {/* Contact */}
              <Accordion isOpen={isPersonAccordionOpen} toggle={() => setIsPersonAccordionOpen(!isPersonAccordionOpen)} icon={<MdContacts />} title="Primary Contact">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <Controller name="personName" control={control} render={({ field }) => (
                    <FloatInput label="Person Name" {...field} />
                  )} />
                  <Controller name="phoneNumber" control={control} render={({ field }) => (
                    <FloatInput label="Phone Number" {...field} />
                  )} />
                  <Controller name="email" control={control} render={({ field }) => (
                    <FloatInput label="Email" {...field} error={!!errors.email} helperText={errors.email?.message} />
                  )} />
                  <Controller name="destination" control={control} render={({ field }) => (
                    <FloatInput label="Destination" {...field} />
                  )} />
                </div>
              </Accordion>

            

<AddressSection2
  control={control}
  errors={errors}
  setValue={setValue}
  isAddressAccordionOpen={isAddressAccordionOpen}
  setIsAddressAccordionOpen={setIsAddressAccordionOpen}
/>
              <div className="flex justify-end space-x-3">
                <CustomButton type="submit" color="success" disabled={loading}>{loading ? "Creating..." : "Create"}</CustomButton>
                <CustomButton type="button" color="warning" onClick={handleCancel}>Cancel</CustomButton>
              </div>
            </form>
          </div>
        </div>
      </div>
    </Fragment>
  );
};

export default CreateLocation;
