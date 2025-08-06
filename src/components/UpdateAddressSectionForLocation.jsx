import React from "react";
import { FaRegAddressCard } from "react-icons/fa";
import Accordion from "./Accordion/Accordion";
import UpdateFloatingInputBox from "./inputs/UpdateFloatingInputBox";


const UpdateAddressSectionForLocation = ({
  formValues,
  handleChange,
  isEditable,
  isOpen,
  toggleOpen,
}) => {
  const renderInput = (label, name) => (
    <UpdateFloatingInputBox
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
    <Accordion
      title="Address"
      icon={<FaRegAddressCard size={16} />}
      isOpen={isOpen}
      toggle={toggleOpen}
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
  );
};

export default UpdateAddressSectionForLocation;
