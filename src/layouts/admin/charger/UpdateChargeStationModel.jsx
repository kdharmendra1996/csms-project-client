import { Button, Modal, ModalBody, ModalFooter, ModalHeader } from "flowbite-react";
import { useContext, useEffect, useState } from "react";
import { useDispatch, useSelector } from 'react-redux';
import {
  getChargeStationModelById,
  updateChargeModelBySuperAdmin,
} from '../../../hooks/chargeStationModelSlice';
import FloatingInputWithIcon from "../../../components/inputs/FloatingInputWithIcon";
import FloatingSelectWithIcon from "../../../components/inputs/FloatingSelectWithIcon";

import {
  FaPlug, FaBolt, FaNetworkWired, FaCar, FaAward
} from "react-icons/fa";
import {
  MdCable, MdEvStation, MdOutlineLockPerson, MdOutlineSettingsInputSvideo
} from "react-icons/md";
import { TbPlugConnected } from "react-icons/tb";
import { VscTypeHierarchySub } from "react-icons/vsc";
import { RiFlashlightFill } from "react-icons/ri";
import { FcChargeBattery } from "react-icons/fc";
import { PiGlobeXFill } from "react-icons/pi";
import { GoShieldLock } from "react-icons/go";
import { ImPower } from "react-icons/im";
import { DarkModeContext } from "../../../theme/DarkModeContext";
const UpdateChargeStationModel = ({ isOpen, onClose, modelData }) => {
     const { darkMode } = useContext(DarkModeContext);
  const dispatch = useDispatch();
  const { model, loading } = useSelector((state) => state.chargeStationModel);
  const [form, setForm] = useState({
    brandName: '',
    name: '',
    connectorCount: '',
    connectorType: '',
    powerKW: '',
    series: '',
    inputSupply: '',
    chargeRating: '',
    ipRating: '',
    connectivity: '',
    cableLength: '',
    authorization: '',
    protection: '',
    suitableEVs: '',
    sockets: '',
    guns: '',
    additionalInfo: ''
  });

  const [errors, setErrors] = useState({});

  //Fetch model when modal opens
  useEffect(() => {
    if (isOpen && modelData?.modelId && modelData?.createdAt) {
      dispatch(getChargeStationModelById({
        modelId: modelData.modelId,
        createdAt: modelData.createdAt
      }));
    }
  }, [isOpen, modelData]);

  // Populate form when model loads
  useEffect(() => {
    if (model) {
      setForm({
        brandName: model.brandName || '',
        name: model.name || '',
        connectorCount: model.connectorCount || '',
        connectorType: model.connectorType || '',
        powerKW: model.powerKW || '',
        series: model.series || '',
        inputSupply: model.inputSupply || '',
        chargeRating: model.chargeRating || '',
        ipRating: model.ipRating || '',
        connectivity: model.connectivity || '',
        cableLength: model.cableLength || '',
        authorization: model.authorization || '',
        protection: model.protection || '',
        suitableEVs: model.suitableEVs || '',
        sockets: model.sockets || '',
        guns: model.guns || '',
        additionalInfo: model.additionalInfo || ''
      });
    }
  }, [model]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const generateUniqueCode = (pesId, connectorType, powerKW, guns) => {
    const kw = powerKW ? `${parseInt(powerKW)}KW` : '0KW';
    const g = guns ? `${guns}G` : '0G';
    return `${pesId}-${connectorType}-${kw}-${g}`;
  };

  const handleSubmit = () => {
    const requiredFields = [
      "brandName", "name", "connectorCount", "connectorType", "powerKW", "series",
      "suitableEVs", "inputSupply", "chargeRating", "ipRating", "connectivity",
      "cableLength", "authorization", "protection", "sockets", "guns"
    ];

    const newErrors = {};
    requiredFields.forEach((field) => {
      if (!form[field] || form[field].toString().trim() === "") {
        newErrors[field] = `${field.replace(/([A-Z])/g, " $1")} is required`;
      }
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const uniqueCode = generateUniqueCode(modelData.pesId, form.connectorType, form.powerKW, form.guns);
    const dto = { ...form, uniqueCode };

    dispatch(updateChargeModelBySuperAdmin({
      pesId: modelData.pesId,
      modelId: modelData.modelId,
      createdAt: modelData.createdAt,
      dto
    }));

    onClose(); // Close modal after update
  };

  const connectorOptions = ["CCS2", "Type2", "GBT-1", "BharatAC"];
  const suitableEVOptions = ["Bike", "Scooter", "Van", "Pickup", "Car", "Bus"];

  const renderInput = (label, name, icon, type = "text") => (
    <FloatingInputWithIcon
      label={label}
      name={name}
      id={name}
      icon={icon}
      type={type}
      value={form[name]}
      onChange={handleChange}
      error={errors[name]}
    />
  );

  const renderSelect = (label, name, options, icon) => (
    <FloatingSelectWithIcon
      icon={icon}
      label={label}
      name={name}
      onChange={handleChange}
      options={options}
      value={form[name]}
      error={errors[name]}
    />
  );

  return (
    <Modal show={isOpen} onClose={onClose} size="7xl" className="[&>div]:!max-w-[1000px]">
     
       <ModalHeader
          className={`p-6 border-b ${
            darkMode 
              ? "bg-gradient-to-r from-green-800 to-green-700 border-green-600 text-white" 
              : "bg-gradient-to-r from-green-100 to-white border-gray-200 text-green-800"
          }`}
        >
          <div>
            <h3 className="text-xl font-bold tracking-wide flex items-center gap-2">
              <MdEvStation className="text-green-500" />
                Manage Charge Station Model
            </h3>
            <p className={`text-sm mt-1 ${
              darkMode ? "text-green-200" : "text-green-600"
            }`}>
              Please provide all required details for the new charging station model
            </p>
          </div>
        </ModalHeader>
      

      <ModalBody>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {renderInput("Brand Name", "brandName", FaAward)}
            {renderInput("Name", "name", MdEvStation)}
            {renderInput("Connector Count", "connectorCount", TbPlugConnected)}
            {renderSelect("Connector Type", "connectorType", connectorOptions, VscTypeHierarchySub)}
            {renderInput("Power (kW)", "powerKW", ImPower, "number")}
            {renderInput("Series (AC/DC)", "series", RiFlashlightFill)}
            {renderSelect("Suitable EV(s)", "suitableEVs", suitableEVOptions, FaCar)}
            {renderInput("Input Supply", "inputSupply", MdOutlineSettingsInputSvideo)}
            {renderInput("Charging Rating", "chargeRating", FcChargeBattery)}
            {renderInput("IP Rating", "ipRating", PiGlobeXFill)}
            {renderInput("Connectivity", "connectivity", FaNetworkWired)}
            {renderInput("Cable Length", "cableLength", MdCable)}
            {renderInput("Authorization", "authorization", MdOutlineLockPerson)}
            {renderInput("Protection", "protection", GoShieldLock)}
            {renderInput("Number of Sockets", "sockets", FaPlug, "number")}
            {renderInput("Number of Guns", "guns", FaBolt, "number")}
          </div>

          <div className="mt-6">
            <label htmlFor="additionalInfo" className="text-sm text-gray-600 mb-1 block">
              Additional Information
            </label>
            <textarea
              id="additionalInfo"
              name="additionalInfo"
              value={form.additionalInfo}
              onChange={handleChange}
              rows={4}
              className={`w-full p-3 text-sm border rounded focus:outline-none transition ${
                errors.additionalInfo
                  ? 'border-red-500 focus:ring-red-500'
                  : 'border-gray-300 focus:ring-2 focus:ring-green-500'
              }`}
              placeholder="Enter any other specifications or notes..."
            />
            {errors.additionalInfo && (
              <p className="text-red-500 text-xs mt-1">{errors.additionalInfo}</p>
            )}
          </div>
        </div>
      </ModalBody>

      <ModalFooter className="border-0">
        <Button className="green-bg hover:bg-green-700 text-white rounded px-4 py-2" onClick={handleSubmit} disabled={loading}>
          {loading ? "Submitting..." : "Submit"}
        </Button>
        <Button color="alternative" className="rounded px-4 py-2" onClick={onClose}>
          Close
        </Button>
      </ModalFooter>
    </Modal>
  );
};

export default UpdateChargeStationModel;
