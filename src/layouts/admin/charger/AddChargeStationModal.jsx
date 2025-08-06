import React, { useContext, useEffect, useState } from "react";
import { Button, Modal, ModalBody, ModalFooter, ModalHeader } from "flowbite-react";
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { toast } from "react-toastify";

// Icons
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

// Components
import FloatingInputWithIcon from "../../../components/inputs/FloatingInputWithIcon";
import FloatingSelectWithIcon, { FloatingEvSelectWithIcon } from "../../../components/inputs/FloatingSelectWithIcon";

// Hooks & Services
import { createChargeStationModel } from '../../../hooks/chargeStationModelSlice';
import { getOrganizationsByOrgType } from "../../../hooks/organizationThunks";

// Context & Utils
import { DarkModeContext } from "../../../theme/DarkModeContext";
import { chargeModalSchema } from "../../../validations/validationSchema";
import { FloatingMultiSelect } from "../../../components/inputs/MUI/FloatingSelect";

const AddChargeStationModal = ({ isOpen, onClose }) => {
  // Context
    const { darkMode } = useContext(DarkModeContext);
  const dispatch = useDispatch();
  const { userInfo } = useSelector((state) => state.user);
  const { organizations } = useSelector((state) => state?.organization);
  const navigate = useNavigate();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const pesId = userInfo?.pesId;
  const role = userInfo?.jwtRoles || [];

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(chargeModalSchema),
    mode: 'onChange',
    defaultValues: {
      brandName: '',
      vendorId: '',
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
      suitableEVs: [],
      sockets: '',
      guns: '',
      uniqueCode: '',
      additionalInfo: ''
    }
  });

  const suitableEVOptions = [
    { label: "Bike", value: "Bike" },
    { label: "Scooter", value: "Scooter" },
    { label: "Van", value: "Van" },
    { label: "Pickup", value: "Pickup" },
    { label: "Car", value: "Car" },
    { label: "Bus", value: "Bus" },
  ];

  const connectorOptions = ["-- Select Connector Type --", "CCS2", "Type2", "GBT-1", "BharatAC"];

  useEffect(() => {
    if ((role.includes('SUPER_ADMIN') || role.includes('ADMIN'))) {
      dispatch(getOrganizationsByOrgType({ orgType: 'VENDOR' }));
    }
  }, [role, dispatch]);

  useEffect(() => {
    const brandName = watch("brandName");
    const matchedVendor = organizations?.find(
      (org) => (org.orgName || org.organisation)?.toLowerCase() === brandName?.toLowerCase()
    );
    setValue("vendorId", matchedVendor?.orgId || "");
  }, [watch("brandName"), organizations, setValue]);

  const onSubmit = async (data) => {
    if (isSubmitting) return;
    setIsSubmitting(true);

    try {
      const finalData = {
        ...data,
        connectorCount: parseInt(data.connectorCount || 0),
        powerKW: parseInt(data.powerKW || 0),
        sockets: parseInt(data.sockets || 0),
        guns: parseInt(data.guns || 0),
        suitableEVs: Array.isArray(data.suitableEVs) ? data.suitableEVs : [data.suitableEVs].filter(Boolean)
      };

      await dispatch(createChargeStationModel(finalData)).unwrap();
      toast.success("Charge Station Model created successfully");
      reset();
      onClose();
      navigate("/dashboard/charge-station/model");
    } catch (error) {
      toast.error(error?.response?.data?.message || error?.message || "Failed to create charge station model");
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderInput = (label, name, icon, type = "text") => (
    <FloatingInputWithIcon
      label={label}
      name={name}
      id={name}
      icon={icon}
      type={type}
      {...register(name)}
      value={watch(name)}
      onChange={(e) => setValue(name, e.target.value)}
      error={errors[name]?.message}
    />
  );

  const renderSelect = (label, name, options = [], icon) => (
    <FloatingSelectWithIcon
      icon={icon}
      label={label}
      name={name}
      options={options}
      {...register(name)}
      value={watch(name)}
      onChange={(e) => setValue(name, e.target.value)}
      error={errors[name]?.message}
    />
  );

  return (
  <Modal 
  show={isOpen} 
  onClose={onClose} 
  size="7xl" 
  className="[&>div]:!max-w-[1000px] rounded-xl overflow-hidden"
  dismissible={!isSubmitting}
>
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
        Add New Charge Station Model
      </h3>
      <p className={`text-sm mt-1 ${
        darkMode ? "text-green-200" : "text-green-600"
      }`}>
        Please provide all required details for the new charging station model
      </p>
    </div>
  </ModalHeader>

  <form onSubmit={handleSubmit(onSubmit)}>
    <ModalBody
      className={`p-6 transition-colors duration-200 ${
        darkMode ? "bg-blue-950 text-gray-100" : "bg-white text-gray-900"
      }`}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Column 1 */}
        <div className="space-y-4">
          <div className="bg-gradient-to-r from-blue-500/10 to-transparent p-4 rounded-lg">
            <h4 className="font-medium text-sm mb-3 flex items-center gap-2">
              <MdEvStation className="t-1" />
              <span>Basic Information</span>
            </h4>
            {renderInput("Brand Name", "brandName", MdEvStation)}
            {renderInput("Unique Code", "uniqueCode", MdOutlineSettingsInputSvideo)}
            {renderInput("Model Name", "name", MdEvStation)}
          </div>

          <div className="bg-gradient-to-r from-blue-500/10 to-transparent p-4 rounded-lg">
            <h4 className="font-medium text-sm mb-3 flex items-center gap-2">
              <TbPlugConnected className="t-1" />
              <span>Connector Details</span>
            </h4>
            {renderInput("Connector Count", "connectorCount", TbPlugConnected, "number")}
            {renderSelect("Connector Type", "connectorType", connectorOptions, VscTypeHierarchySub)}
          </div>
        </div>

        {/* Column 2 */}
        <div className="space-y-4">
          <div className="bg-gradient-to-r  from-blue-500/10 to-transparent p-4 rounded-sm">
            <h4 className="font-medium text-sm mb-3 flex items-center gap-2">
              <ImPower className="t-1" />
              <span>Power Specifications</span>
            </h4>
            {renderInput("Power (kW)", "powerKW", ImPower, "number")}
            {renderInput("Series (AC/DC)", "series", RiFlashlightFill)}
            {renderInput("Input Supply", "inputSupply", MdOutlineSettingsInputSvideo)}
            {renderInput("Charging Rating", "chargeRating", FcChargeBattery)}
          </div>

          <div className="bg-gradient-to-r from-blue-500/10 to-transparent p-4 rounded-lg">
            <h4 className="font-medium text-sm mb-3 flex items-center gap-2">
              <GoShieldLock className="t-1" />
              <span>Safety Features</span>
            </h4>
            {renderInput("IP Rating", "ipRating", PiGlobeXFill)}
            {renderInput("Protection", "protection", GoShieldLock)}
          </div>
        </div>

        {/* Column 3 */}
        <div className="space-y-4">
          <div className="bg-gradient-to-r from-green-500/10 to-transparent p-4 rounded-lg">
            <h4 className="font-medium text-sm mb-3 flex items-center gap-2">
              <FaCar className="t-1" />
              <span>Compatibility</span>
            </h4>

            <FloatingEvSelectWithIcon
              icon={FaCar}
              label="Suitable EV(s)"
              name="suitableEVs"
              value={watch("suitableEVs") || []}
              onChange={(e) => setValue("suitableEVs", e.target.value)}
              options={suitableEVOptions}
              required
              error={errors.suitableEVs?.message}
            />

                 
           
          </div>

          <div className="bg-gradient-to-r from-blue-500/10 to-transparent p-4 rounded-lg">
            <h4 className="font-medium text-sm mb-3 flex items-center gap-2">
              <FaNetworkWired className="t-1" />
              <span>Connectivity</span>
            </h4>
            {renderInput("Connectivity", "connectivity", FaNetworkWired)}
            {renderInput("Cable Length", "cableLength", MdCable)}
            {renderInput("Authorization", "authorization", MdOutlineLockPerson)}
          </div>

          <div className="bg-gradient-to-r from-blue-500/10 to-transparent p-4 rounded-lg">
            <h4 className="font-medium text-sm mb-3 flex items-center gap-2">
              <FaPlug className="t-1" />
              <span>Physical Configuration</span>
            </h4>
            {renderInput("Number of Sockets", "sockets", FaPlug, "number")}
            {renderInput("Number of Guns", "guns", FaBolt, "number")}
          </div>
        </div>
      </div>

      {/* Additional Info Section */}
      <div className="mt-6 bg-gradient-to-r from-blue-500/10 to-transparent p-4 rounded-lg">
        <h4 className="font-medium text-sm mb-3 flex items-center gap-2">
          <MdCable className="t-1" />
          <span>Additional Specifications</span>
        </h4>
        <label
          htmlFor="additionalInfo"
          className={`text-sm mb-2 block ${
            darkMode ? "text-blue-200" : "text-gray-600"
          }`}
        >
          Any other important details about this model
        </label>
        <textarea
          id="additionalInfo"
          {...register("additionalInfo")}
          value={watch("additionalInfo")}
          onChange={(e) => setValue("additionalInfo", e.target.value)}
          rows={3}
          className={`w-full p-3 text-sm border rounded-lg transition-all focus:outline-none focus:ring-2 ${
            darkMode
              ? `bg-blue-900/50 border-blue-700 text-white placeholder-blue-300 focus:ring-blue-500`
              : `bg-white border-gray-300 text-gray-800 placeholder-gray-400 focus:ring-blue-400`
          } ${
            errors.additionalInfo ? 'border-red-500 focus:ring-red-400' : ''
          }`}
          placeholder="E.g., Special features, certifications, installation requirements..."
        />
      </div>
    </ModalBody>

    <ModalFooter className={`p-4 border-t ${
      darkMode ? "border-blue-800 bg-blue-900/50" : "border-gray-200 bg-gray-50"
    }`}>
      <div className="flex justify-end w-full gap-3">
        <Button 
          color="gray" 
          className={`rounded-lg px-5 py-2.5 font-medium ${
            darkMode ? "hover:bg-gray-600" : "hover:bg-gray-200"
          }`}
          onClick={onClose}
          disabled={isSubmitting}
        >
          Cancel
        </Button>
        <Button 
          type="submit"
          className={`rounded-lg px-5 py-2.5 font-medium transition-all ${
            darkMode 
              ? "bg-green-600 hover:bg-green-700 text-white" 
              : "bg-green-500 hover:bg-green-600 text-white"
          } shadow-md ${
            (isSubmitting) ? "opacity-70 cursor-not-allowed" : "hover:shadow-lg"
          }`}
          disabled={isSubmitting}
          isProcessing={isSubmitting}
        >
          {isSubmitting ? 'Creating Model...' : 'Create Model'}
        </Button>
      </div>
    </ModalFooter>
  </form>
</Modal>
  );
};

export default AddChargeStationModal;