import React, { useContext, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { DarkModeContext } from "../../theme/DarkModeContext";
import { MdContacts } from "react-icons/md";
import { PiMoneyFill } from "react-icons/pi";
import { FaRegAddressCard } from "react-icons/fa";
import { toast } from "react-toastify";

import CustomButton from "../../components/CustomButton";
import Accordion from "../../components/Accordion/Accordion";
import UpdateFloatingInputBox from "../../components/inputs/UpdateFloatingInputBox";
import UpdateFloatingSelectBox from "../../components/inputs/UpdateFloatingSelectBox";
import FieldInformation from "../FieldInformation";
import {
  getLocationOnlyById,
  updateLocation,
  deleteLocation,
} from "../../hooks/locationThunks";
import { FloatingMultiSelect } from "../../components/inputs/MUI/FloatingSelect";

const UpdateLocation = ({ locationId, isEditable, setIsEditable, isEditableByRole }) => {
  const { darkMode } = useContext(DarkModeContext);
  const dispatch = useDispatch();

  const { userInfo } = useSelector((state) => state.user);
  const { selected } = useSelector((state) => state.location);

  const [formValues, setFormValues] = useState({});
  const [accordions, setAccordions] = useState({
    person: false,
    contract: false,
    address: false,
  });

  // Load selected location
  useEffect(() => {
    dispatch(getLocationOnlyById(locationId));
  }, [dispatch, locationId]);

  // Sync form state
  // useEffect(() => {
  //   if (selected) {
  //     setFormValues({
  //       organisation: selected.organisation || "",
  //       locationName: selected.locationName || "",
  //       locUniqueShortName: selected.locUniqueShortName || "",
  //       shortCode: selected.shortCode || "",
  //       type: selected.type || "",
  //       locationTags: selected.locationTags || "",
  //       status: selected.status || "",
  //       amenities: selected.amenities || "",
  //       chargeType: selected.chargeType || "",
  //       orgPercentage: selected.orgPercentage || "",
  //       lcpPercentage: selected.lcpPercentage || "",
  //       personName: selected.personName || "",
  //       phoneNumber: selected.phoneNumber || "",
  //       email: selected.email || "",
  //       destination: selected.destination || "",
  //       addressLine1: selected.addressLine1 || "",
  //       addressLine2: selected.addressLine2 || "",
  //       landmark: selected.landmark || "",
  //       city: selected.city || "",
  //       state: selected.state || "",
  //       country: selected.country || "",
  //       pinCode: selected.pinCode || "",
  //       what3Words: selected.what3Words || "",
  //       latitude: selected.latitude || "",
  //       longitude: selected.longitude || "",
  //     });
  //   }
  // }, [selected]);

useEffect(() => {
  if (selected) {
    setFormValues({
      organisation: selected.organisation ?? "",
      locationName: selected.locationName ?? "",
      locUniqueShortName: selected.locUniqueShortName ?? "",
      shortCode: selected.shortCode ?? "",
      type: selected.type ?? "",
      locationTags: selected.locationTags ?? "",
      status: selected.status ?? "",
      amenities: Array.isArray(selected.amenities) ? selected.amenities : [],
      chargeType: selected.chargeType ?? "",
      orgPercentage: selected.orgPercentage ?? "",
      lcpPercentage: selected.lcpPercentage ?? "",
      personName: selected.personName ?? "",
      phoneNumber: selected.phoneNumber ?? "",
      email: selected.email ?? "",
      destination: selected.destination ?? "",
      addressLine1: selected.addressLine1 ?? "",
      addressLine2: selected.addressLine2 ?? "",
      landmark: selected.landmark ?? "",
      city: selected.city ?? "",
      state: selected.state ?? "",
      country: selected.country ?? "",
      pinCode: selected.pinCode ?? "",
      what3Words: selected.what3Words ?? "",
      latitude: selected.latitude ?? "",
      longitude: selected.longitude ?? "",
    });
  }
}, [selected]);



  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isEditableByRole) {
      toast.error("You are not authorized to perform this action.");
      return;
    }

    const updatedFormData = {
      ...formValues,
      orgId: selected?.orgId,
      locationId: selected?.locationId,
      adminId: userInfo?.userId,
      pesId: userInfo?.pesId,
      updatedDate: new Date().toISOString(),
      latitude: parseFloat(formValues.latitude) || 0,
      longitude: parseFloat(formValues.longitude) || 0,
    };

    const currentData = {
      ...selected,
      latitude: parseFloat(selected.latitude) || 0,
      longitude: parseFloat(selected.longitude) || 0,
    };

    const changed = Object.keys(updatedFormData).some(
      (key) => updatedFormData[key] !== currentData[key]
    );

    if (!changed) {
      toast.warning("No changes detected.");
      return;
    }

    try {
      const result = await dispatch(
        updateLocation({
          orgId: selected.orgId,
          locationId: selected.locationId,
          formData: updatedFormData,
        })
      );

      if (updateLocation.fulfilled.match(result)) {
        toast.success("Location updated successfully!");
        const updatedData = result.payload;
        setFormValues({
          ...updatedData,
          latitude: updatedData.latitude || "",
          longitude: updatedData.longitude || "",
        });
        setIsEditable(false);
      } else {
        toast.error(result.payload || "Update failed.");
      }
    } catch (err) {
      toast.error("Something went wrong.");
    }
  };

  const handleDelete = async () => {
    if (!isEditableByRole) {
      toast.error("You are not authorized to delete this.");
      return;
    }

    if (window.confirm("Are you sure you want to delete this location?")) {
      try {
        const result = await dispatch(
          deleteLocation({
            orgId: selected?.orgId,
            locationId: selected?.locationId,
          })
        );
        if (deleteLocation.fulfilled.match(result)) {
          toast.success("Location deleted successfully!");
        } else {
          toast.error(result.payload || "Deletion failed.");
        }
      } catch (err) {
        toast.error("Error deleting location.");
      }
    }
  };

  const handleCancel = () => {
    setIsEditable(false);
    if (selected) {
      setFormValues({
        ...selected,
        latitude: selected.latitude || "",
        longitude: selected.longitude || "",
      });
    }
  };

  // Reusable render helpers
  const renderInput = (label, name) => (
    <UpdateFloatingInputBox
      label={label}
      name={name}
      value={formValues[name] || ""}
      onChange={handleChange}
      disabled={!isEditable || !isEditableByRole}
    />
  );

const renderSelect = (label, name, options) => (
  <UpdateFloatingSelectBox
    label={label}
    name={name}
    value={formValues[name] || ""}
    onChange={handleChange}
    options={options}
    disabled={!isEditable || !isEditableByRole}
  />
);



  return (
    <section className="relative">
      <form className="gap-2" onSubmit={handleSubmit}>
       <div
  className={`grid grid-cols-1 md:grid-cols-3 p-6 rounded-0 shadow space-y-6 gap-6 ${
    darkMode
      ? "bg-gradient-to-br from-blue-950 to-blue-700 text-gray-200"
      : "bg-white text-black"
  }`}
>

          {renderInput("Organisation", "organisation")}
          {renderInput("Location Name", "locationName")}
          {renderInput("Location Unique Short Name", "locUniqueShortName")}
          {renderInput("Location Short Code", "shortCode")}
          
         {renderSelect("Type", "type", ["Public", "DCP", "Private", "Government"])}
{renderSelect("Location Tags", "locationTags", ["Tag1", "Tag2"])}
{renderSelect("Status", "status", ["Active", "Inactive", "Pending"])}

         <FloatingMultiSelect
  label="Amenities"
  name="amenities"
  value={formValues.amenities || []}
  options={[
    "Wi-Fi",
    "Parking",
    "Swimming Pool",
    "Gym",
    "Air Conditioning",
  ]}
  onChange={(e) =>
    setFormValues((prev) => ({
      ...prev,
      amenities: e.target.value,
    }))
  }
  disabled={!isEditable || !isEditableByRole}
/>

          {renderSelect("Charge Type", "chargeType", ["Ingreen Volate", "Type2", "Type3"])}
        </div>

        <Accordion
          isOpen={accordions.contract}
          toggle={() => setAccordions({ ...accordions, contract: !accordions.contract })}
          title="Contract Information"
          icon={<PiMoneyFill size={16} />}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {renderInput("Contract Owner Share", "orgPercentage")}
            {renderInput("LCP Share", "lcpPercentage")}
          </div>
        </Accordion>

        <Accordion
          isOpen={accordions.person}
          toggle={() => setAccordions({ ...accordions, person: !accordions.person })}
          title="Primary Contact"
          icon={<MdContacts size={16} />}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {renderInput("Person Name", "personName")}
            {renderInput("Phone Number", "phoneNumber")}
            {renderInput("Email ID", "email")}
            {renderInput("Destination", "destination")}
          </div>
        </Accordion>

        <Accordion
          isOpen={accordions.address}
          toggle={() => setAccordions({ ...accordions, address: !accordions.address })}
          title="Address"
          icon={<FaRegAddressCard size={16} />}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {renderInput("Address Line 1", "addressLine1")}
            {renderInput("Address Line 2", "addressLine2")}
            {renderInput("Landmark", "landmark")}
            {renderInput("City", "city")}
            {renderInput("State", "state")}
            {renderInput("Pin/Zip Code", "pinCode")}
            {renderInput("Country", "country")}
            {renderInput("What3Words", "what3Words")}
            {renderInput("Latitude", "latitude")}
            {renderInput("Longitude", "longitude")}
          </div>
        </Accordion>

        {/* Action Buttons */}
        {isEditable && isEditableByRole && (
          <div className="flex justify-center gap-4 mt-4">
            <CustomButton type="submit" color="success">Update</CustomButton>
            <CustomButton type="button" color="warning" onClick={handleCancel}>Cancel</CustomButton>
            <CustomButton type="button" color="error" onClick={handleDelete}>Delete</CustomButton>
          </div>
        )}
      </form>

      <div className="relative flex justify-end mt-4 mb-2">
        <FieldInformation data={selected} />
      </div>
    </section>
  );
};

export default UpdateLocation;
