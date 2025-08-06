
import React, { Fragment, useRef, useState, useContext } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useForm, FormProvider } from 'react-hook-form';
import { toast } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';
import { BsFillEvStationFill } from 'react-icons/bs';
import { RiRoadMapFill } from "react-icons/ri";
import { yupResolver } from '@hookform/resolvers/yup';

import CustomButton from '../../../components/CustomButton';
import Accordion from '../../../components/Accordion/Accordion';
import MapComponent from '../../../components/MapComponent';
import ConnectorsTable from '../../../components/ConnectorsTable';
import AddressSection2 from '../../../components/AddressSection2';
import PageHeader from '../../../components/PageHeader';

import AddTariff from './AddTariff';
import AddConnectionDetail from './AddConnectionDetail';
import AddChargeModel from './AddChargeModel';
import AddChargeStation from './AddChargeStation';
import { chargerFormSchema } from '../../../validations/validationSchema';
import { DarkModeContext } from '../../../theme/DarkModeContext';
import { createChargerBundle } from '../../../hooks/chargerThunkd';
import AddCpoInformation from './AddCpoInformation';

const CreateChargeStation = () => {
  const { darkMode } = useContext(DarkModeContext);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { userInfo } = useSelector((state) => state.user);
  const role = userInfo?.jwtRoles || [];

  const connectionRef = useRef();
  const stationRef = useRef();
   const formRef = useRef();

  const [isAddressAccordionOpen, setIsAddressAccordionOpen] = useState(false);
  const [isMapOpen, setIsMapOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [connectors, setConnectors] = useState([]);
  const [tariffList, setTariffList] = useState([]);

  const methods = useForm({
    defaultValues: {
      chargeBoxId: '', 
      chargePoint: '', 
      ocppProtocol: 'ocpp1.6', 
      chargeSerialNumber: '', 
      controller: '', 
      controllerSerialNumber: '', 
      firmwareVersion: '',
      siteSurveyNumber: '', 
      siteSurveyDate: '', 
      warrantyStartDate: '', 
      activationDate: '', 
      warrantyPeriod: '',
      registrationStatus: 'Active', 
      businessModel: 'Public', 
      securityProfile: 'Public', 
      status: 'Online',
      organisation: '', 
      orgId: '', 
      locationId: '', 
      locationName: '',
      connectorStatus: '', 
      chargeModel: '', 
      offlineSince: '', 
      commissionMode: false,
      latitude: '', 
      longitude: '', 
      vendor: '', 
      vendorId: '',
      addressLine1: '',
      addressLine2: '',
      landmark: '',
      country: '',
      city: '',
      state: '',
      pinCode: '',
      what3Words: '',
      simCardType: '', 
      mobileNumber: '',
      simCardNumber: '',
      simCardProvider: '',
      simCardPayee: '',
      simCardOwner: ''
    },
    resolver: yupResolver(chargerFormSchema),
    mode: 'onChange'
  });

  const {
    control,
    handleSubmit,
    formState: { errors },
    setValue,
    getValues,
    trigger,
    reset
  } = methods;

  const handleOrgAndLocationChange = (orgId, orgName, locationId, locationName) => {
    setValue('orgId', orgId);
    setValue('organisation', orgName);
    setValue('locationId', locationId);
    setValue('locationName', locationName);
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return null;
    const date = new Date(dateStr);
    return isNaN(date.getTime()) ? null : date.toISOString();
  };

  const onSubmit = async (formData) => {
    setLoading(true);
    
    try {
      // Validate all child components in parallel
      const [connectionData, stationData] = await Promise.all([
        connectionRef.current?.validateAndGetData(),
        stationRef.current?.validateAndGetData()
      ]);

      // Validate required data
      const errors = [];
      if (!connectionData) errors.push("Connection details");
      if (!stationData) errors.push("Station information");
      if (connectors.length === 0) errors.push("At least one connector");
      if (!formData.addressLine1 || !formData.city || !formData.country) errors.push("Address information");

      // if (errors.length > 0) {
      //   toast.error(`Please complete: ${errors.join(', ')}`);
      //   return;
      // }

      // Check authorization
      if (!role.includes('SUPER_ADMIN') && !role.includes('ADMIN')) {
        toast.error('You are not authorized to create a location.');
        return;
      }

      // Prepare payload
      const generatedchargeBoxId = formData.chargeBoxId?.trim() || `charger-${uuidv4()}`;

      const payload = {
        charger: {
          ...formData,
          chargeBoxId: generatedchargeBoxId,
          chargePoint: formData.chargePoint?.trim(),
          controller: formData.controller?.trim(),
          controllerSerialNumber: formData.controllerSerialNumber?.trim(),
          siteSurveyDate: formatDate(formData.siteSurveyDate),
          warrantyStartDate: formatDate(formData.warrantyStartDate),
          activationDate: formatDate(formData.activationDate),
          connectors,
          tariffs: tariffList,
        },
        connection: {
          chargeBoxId: generatedchargeBoxId,
          ...connectionData
        },
      };

      // Submit data
      const result = await dispatch(createChargerBundle(payload));
      
      if (result.error) {
        throw new Error(result.error.message || 'Submission failed');
      }

      toast.success('Charge station created successfully!');
     // navigate('/dashboard/charge-stations');
    } catch (error) {
      toast.error(error.message || 'Failed to create charge station');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    reset();
    setConnectors([]);
    setTariffList([]);
  };


  return (
    <Fragment>
      <div className="relative min-h-screen overflow-hidden">
        <div className="relative z-10 p-4 md:p-6 lg:p-8">
          <PageHeader
            icon={BsFillEvStationFill}
            title="Add Charge Station"
            paths={[
              { label: 'Dashboard', to: '/dashboard' },
              { label: 'Create Locations' },
              { label: 'Your Location' }
            ]}
          />

          <div className="mt-8">
            <div className="relative py-10 px-6 md:px-12 bg-green-600 rounded-0 overflow-hidden">
              <div
                className={`absolute inset-0 clip-path-custom ${
                  darkMode ? "bg-blue-800" : "bg-gray-100"
                }`}
                aria-hidden="true"
              />

              <FormProvider {...methods}>
                <form onSubmit={handleSubmit(onSubmit)} className="relative p-1 space-y-4">
                  <AddChargeStation
                    control={control}
                    errors={errors}
                    setValue={setValue}
                    getValues={getValues}
                    trigger={trigger}
                    onOrgAndLocationSelect={handleOrgAndLocationChange}
                    ref={stationRef}
                    isLoading={loading}
                  />

        <AddConnectionDetail
  ref={connectionRef}
  control={control}
  errors={errors}
  setValue={setValue}
  getValues={getValues}
  trigger={trigger}
/>
                 
                  <AddChargeModel
  ref={formRef}
  control={methods.control}
  errors={methods.formState.errors}
  setValue={methods.setValue}
  getValues={methods.getValues}
  trigger={methods.trigger}
/>

<AddCpoInformation orgType="CPO" />



                  <ConnectorsTable 
                    connectors={connectors} 
                    setConnectors={setConnectors} 
                  />

                  <AddTariff 
                    tariffList={tariffList} 
                    setTariffList={setTariffList} 
                  />

                  <AddressSection2
                    control={control}
                    errors={errors}
                    setValue={setValue}
                    isAddressAccordionOpen={isAddressAccordionOpen}
                    setIsAddressAccordionOpen={setIsAddressAccordionOpen}
                  />

                  <Accordion
                    isOpen={isMapOpen}
                    toggle={() => setIsMapOpen(!isMapOpen)}
                    icon={<RiRoadMapFill size={16} />}
                    title="Maps"
                  >
                    <MapComponent />
                  </Accordion>

                  <div className="flex justify-end space-x-3 pt-4">
                    <CustomButton 
                      type="submit" 
                      color="success" 
                      disabled={loading}
                    >
                      {loading ? 'Creating...' : 'Create'}
                    </CustomButton>
                    <CustomButton 
                      type="button" 
                      color="warning" 
                      onClick={handleCancel}
                    >
                      Cancel
                    </CustomButton>
                  </div>
                </form>
              </FormProvider>
            </div>
          </div>
        </div>
      </div>
    </Fragment>
  );
};

export default CreateChargeStation;