

import React, { useContext, useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { MdContacts } from "react-icons/md";
import { FaRegAddressCard } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";

import CustomButton from "../../components/CustomButton";
import Accordion from "../../components/Accordion/Accordion";
import UpdateFloatingInputBox from "../../components/inputs/UpdateFloatingInputBox";
import UpdateFloatingSelectBox from "../../components/inputs/UpdateFloatingSelectBox";
import UpdateFloatingDateBox from "../../components/inputs/UpdateFloatingDateBox";
import { getOrganizationByOrgId, updateOrganizationByAdmin, updateOrganizationBySuperAdmin } from "../../hooks/organizationThunks";
import FieldInformation from "../FieldInformation";
import UpdateAddressSection from "../../components/UpdateAddressSection";
import { DarkModeContext } from "../../theme/DarkModeContext";

const UpdateOrganisation = ({ isEditable, isEditableByRole, setIsEditable, userRoles }) => {
  const { name: orgName, id: orgId } = useParams();
  console.log(orgId)
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { darkMode } = useContext(DarkModeContext);
  const { userInfo } = useSelector((state) => state.user);
  const { organization, loading } = useSelector((state) => state.organization);

  const [formValues, setFormValues] = useState({});
  const [accordions, setAccordions] = useState({ contact: false, address: false });

  // Load org data
 useEffect(() => {
  if (orgId) dispatch(getOrganizationByOrgId({ orgId }));
}, [dispatch, orgId]);


  useEffect(() => {
    if (organization && organization.orgName === orgName) {
      setFormValues({
        orgUniqueShortName: organization.orgUniqueShortName || "",
        orgShortCode: organization.orgShortCode || "",
        orgName: organization.orgName || "",
        uniqueNumber: organization.uniqueNumber || organization.orgId || "",
        gstNumber: organization.gstNumber || "",
        orgType: organization.orgType || "PRIVATE",
        status: organization.status || "Active",
        charge: organization.serviceCharge || "",
        agreementDate: organization.agreementDate || "",
        contactPerson: organization.contactPerson || "",
        phoneNumber: organization.phoneNumber || "",
        email: organization.email || "",
        destination: organization.destination || "",
        addressLine1: organization.addressLine1 || "",
        addressLine2: organization.addressLine2 || "",
        landmark: organization.landmark || "",
        city: organization.city || "",
        state: organization.state || "",
        pinCode: organization.pinCode || "",
        country: organization.country || "",
        what3Words: organization.what3Words || "",
      });
    }
  }, [organization, orgName]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!isEditableByRole) return toast.error("You are not authorized to perform this action.");

    try {
      const payload = {
        pesId: userInfo?.pesId,
        orgId,
        dto: formValues,
        ...(userRoles.includes("ADMIN") && { adminId: userInfo?.userId }),
      };

      const result = userRoles.includes("SUPER_ADMIN")
        ? await dispatch(updateOrganizationBySuperAdmin(payload))
        : await dispatch(updateOrganizationByAdmin(payload));

      if (updateOrganizationBySuperAdmin.fulfilled.match(result) || updateOrganizationByAdmin.fulfilled.match(result)) {
        toast.success("Organization updated successfully!");
        setIsEditable(false);
        navigate("/dashboard/organisation");
      } else {
        toast.error("Update failed. Please try again.");
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong during update.");
    }
  };

  const handleCancel = () => {
    setIsEditable(false);
    if (organization) {
      setFormValues((prev) => ({
        ...prev,
        ...organization,
        uniqueNumber: organization.uniqueNumber || organization.orgId || "",
      }));
    }
  };

  const handleDelete = () => {
    if (!isEditableByRole) return toast.error("You are not authorized to delete this.");
    if (window.confirm("Are you sure you want to delete this organization?")) {
      console.log("Deleting org:", organization?.orgId);
      // TODO: dispatch delete action
    }
  };

  // ========== RENDER HELPERS ==========
  const renderInput = (label, name) => (
    <UpdateFloatingInputBox
      label={label}
      name={name}
      value={formValues[name] || ""}
      onChange={handleChange}
      disabled={!isEditable}
      error={!formValues[name]}
      helperText={!formValues[name] ? "This field is required" : ""}
    />
  );

const renderSelect = (label, name, options) => (
  <UpdateFloatingSelectBox
    label={label}
    name={name}
    value={formValues[name] ?? ""}
    onChange={handleChange}
    options={options}
    disabled={!isEditable}
    error={isEditable && !formValues[name]} // Only show error if editable
    helperText={
      isEditable && !formValues[name] ? `${label} is required` : ""
    }
  />
);


  const renderDate = (label, name) => (
    <UpdateFloatingDateBox
      label={label}
      name={name}
      value={formValues[name] || ""}
      onChange={handleChange}
      disabled={!isEditable}
      error={!formValues[name]}
      helperText={!formValues[name] ? `${label} is required` : ""}
    />
  );

  return (
    <section className="relative">
      <form className="relative gap-4" onSubmit={handleUpdate}>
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
        {organization?.orgLogoUrl && (
          <div className="flex justify-center p-4">
            <img
              src={organization.orgLogoUrl}
              alt="Organization Logo"
              className="w-32 h-32 object-contain rounded-full shadow"
            />
          </div>
        )}

        {/* MAIN FORM */}
        

          {renderInput("Organisation Short Name", "orgUniqueShortName")}
          {renderInput("Organisation Short Code", "orgShortCode")}
          {renderInput("Organisation Name", "orgName")}
          {renderInput("Company Identification Number", "uniqueNumber")}
          {renderInput("GST Number", "gstNumber")}
          {renderSelect("Type", "orgType", ["LCP", "DCP", "EMSP","Private", "Government"])}
          {renderSelect("Status", "status", ["ACTIVE", "INACTIVE", "PENDING"])}
          {renderInput("CPO Charge per Station (₹)", "charge")}
          {renderDate("Agreement Date", "agreementDate")}
        </div>

        </div>

        {/* CONTACT */}
        <Accordion
          title="Primary Contact"
          icon={MdContacts}
          isOpen={accordions.contact}
          toggle={() => setAccordions((prev) => ({ ...prev, contact: !prev.contact }))}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {renderInput("Person Name", "contactPerson")}
            {renderInput("Phone Number", "phoneNumber")}
            {renderInput("Email ID", "email")}
            {renderInput("Destination", "destination")}
          </div>
        </Accordion>

        {/* ADDRESS */}

        <UpdateAddressSection
  formValues={formValues}
  handleChange={handleChange}
  isEditable={isEditable}
  isOpen={accordions.address}
  // control={control}
  toggleOpen={() =>
    
    setAccordions((prev) => ({ ...prev, address: !prev.address }))
  }
/>


        {/* ACTION BUTTONS */}
        {isEditable && isEditableByRole && (
          <div className="flex flex-wrap justify-center gap-4 mt-6">
            <CustomButton type="submit" color="success" disabled={loading}>
              {loading ? "Updating..." : "Update"}
            </CustomButton>
            <CustomButton type="button" color="warning" onClick={handleCancel}>
              Cancel
            </CustomButton>
            <CustomButton type="button" color="error" onClick={handleDelete}>
              Delete
            </CustomButton>
          </div>
        )}
      </form>

      {/* FIELD INFO */}
      <div className="relative flex justify-end mt-4 mb-2">
        <FieldInformation data={organization} />
      </div>
    </section>
  );
};

export default UpdateOrganisation;
