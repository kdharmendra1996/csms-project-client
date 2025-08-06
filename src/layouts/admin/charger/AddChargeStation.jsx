

import React, { forwardRef, useCallback, useContext, useEffect, useImperativeHandle } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Controller, useWatch } from 'react-hook-form';

import {
  getLocationsByOrgAndAdmin,
} from '../../../hooks/locationThunks';
import {
  fetchOrgSummaries,
  getOrganizationsByAdminIdPaged,
  getOrganizationsByOrgType,
} from '../../../hooks/organizationThunks';

import FloatingSelect from '../../../components/inputs/MUI/FloatingSelect';
import FloatInput from '../../../components/inputs/MUI/FloatInput';
import FloatingDateInput from '../../../components/inputs/MUI/FloatingDateInput';
import { DarkModeContext } from '../../../theme/DarkModeContext';



const AddChargeStation = forwardRef(({
  control,
  errors,
  setValue,
  getValues,
  trigger,
  onOrgAndLocationSelect,
  isLoading
}, ref) => {
  const dispatch = useDispatch();
  const { darkMode } = useContext(DarkModeContext);
  const { userInfo } = useSelector((state) => state?.user);
  const { organizations } = useSelector((state) => state?.organization);
  const { list: locations } = useSelector((state) => state?.location);
  const role = userInfo?.jwtRoles || [];

  const orgId = useWatch({ control, name: 'orgId' });
  const locationId = useWatch({ control, name: 'locationId' });

  useImperativeHandle(ref, () => ({
    validateAndGetData: async () => {
      const isValid = await trigger();
      return isValid ? getValues() : null;
    }
  }));

  useEffect(() => {
    if (role.includes('ADMIN')) {
      dispatch(getOrganizationsByAdminIdPaged({
        pesId: userInfo?.pesId,
        adminId: userInfo?.userId,
        page: 0,
        size: 100,
      }));
    } else if (role.includes('SUPER_ADMIN')) {
      dispatch(fetchOrgSummaries());
    }
  }, [dispatch, role, userInfo]);

  const handleOrgChange = useCallback((e) => {
    const orgId = e.target.value;
    const selectedOrg = organizations.find(org => org.orgId === orgId);

    setValue('orgId', orgId);
    setValue('organisation', selectedOrg?.orgName || selectedOrg?.organisation || '');
    setValue('locationId', '');
    setValue('locationName', '');

    onOrgAndLocationSelect?.(orgId, selectedOrg?.orgName, '', '');

    if (orgId) {
      dispatch(getLocationsByOrgAndAdmin({
        pesId: userInfo?.pesId,
        adminId: userInfo?.userId,
        orgId,
        page: 0,
        size: 100,
      }));
    }
  }, [organizations, setValue, onOrgAndLocationSelect, dispatch, userInfo]);

  const handleLocationChange = useCallback((e) => {
    const locationId = e.target.value;
    const selectedLocation = locations.find(loc => loc.locationId === locationId);
    if (!selectedLocation) return;

    const orgName = organizations.find(o => o.orgId === selectedLocation.orgId)?.orgName || '';
    setValue('orgId', selectedLocation.orgId);
    setValue('organisation', orgName);
    setValue('locationId', locationId);
    setValue('locationName', selectedLocation.locationName || '');

    onOrgAndLocationSelect?.(
      selectedLocation.orgId,
      orgName,
      locationId,
      selectedLocation.locationName || ''
    );
  }, [locations, organizations, setValue, onOrgAndLocationSelect]);

  const toOptions = (list) => list.map((v) => ({ label: v, value: v }));

  const orgOptions = organizations?.map((org) => ({
    label: org.organisation || org.orgName,
    value: org.orgId,
  })) || [];

  const locationOptions = locations?.map((loc) => ({
    label: loc.locationName,
    value: loc.locationId,
  })) || [];

  const registrationStatusOptions = toOptions(['Accepted', 'Inactive', 'Pending', 'Replaced', 'Suspend', 'Blocked', 'Expired', 'Recieved']);
  const ocppProtocolOptions = toOptions(['ocpp1.6']);
  const businessModelOptions = toOptions(['Opex', 'Capex']);
  const securityProfileOptions = toOptions(['None', 'Profile-1', 'Profile-2']);

  return (
    <div className={`grid grid-cols-1 md:grid-cols-3 gap-6 p-6 shadow rounded-lg transition-colors duration-300 ${
      darkMode ? 'bg-gradient-to-br from-blue-950 to-blue-800 text-white' : 'bg-white t-1'
    }`}>
      {/* Organization */}
      <Controller
        name="orgId"
        control={control}
        render={({ field }) => (
          <FloatingSelect
            {...field}
            label="Organisation"
            options={orgOptions}
            onChange={(e) => {
              field.onChange(e);
              handleOrgChange(e);
            }}
            disabled={!!locationId}
            error={!!errors?.orgId}
            helperText={errors?.orgId?.message}
          />
        )}
      />

      {/* Location */}
      <Controller
        name="locationId"
        control={control}
        render={({ field }) => (
          <FloatingSelect
            {...field}
            label="Location"
            options={locationOptions}
            onChange={(e) => {
              field.onChange(e);
              handleLocationChange(e);
            }}
            disabled={!orgId}
            error={!!errors?.locationId}
            helperText={errors?.locationId?.message}
          />
        )}
      />

      {/* Other Fields */}
      <Controller name="chargeBoxId" control={control} render={({ field }) => <FloatInput {...field} label="Id (lowercase)" error={!!errors?.chargeBoxId} helperText={errors?.chargeBoxId?.message} />} />
      <Controller name="chargePoint" control={control} render={({ field }) => <FloatInput {...field} label="Charge Point Name" error={!!errors?.chargePoint} helperText={errors?.chargePoint?.message} />} />
      <Controller name="chargeSerialNumber" control={control} render={({ field }) => <FloatInput {...field} label="Charge Serial Number" error={!!errors?.chargeSerialNumber} helperText={errors.chargeSerialNumber?.message} />} />
      <Controller name="ocppProtocol" control={control} render={({ field }) => <FloatingSelect {...field} label="OCPP Protocol" options={ocppProtocolOptions} error={!!errors?.ocppProtocol} helperText={errors?.ocppProtocol?.message} />} />
      <Controller name="controller" control={control} render={({ field }) => <FloatInput {...field} label="Controller" error={!!errors?.controller} helperText={errors?.controller?.message} />} />
      <Controller name="controllerSerialNumber" control={control} render={({ field }) => <FloatInput {...field} label="Controller Serial Number" error={!!errors?.controllerSerialNumber} helperText={errors?.controllerSerialNumber?.message} />} />
      <Controller name="firmwareVersion" control={control} render={({ field }) => <FloatInput {...field} label="Firmware Version" error={!!errors?.firmwareVersion} helperText={errors?.firmwareVersion?.message} />} />
      <Controller name="siteSurveyNumber" control={control} render={({ field }) => <FloatInput {...field} label="Site Survey Number" error={!!errors?.siteSurveyNumber} helperText={errors?.siteSurveyNumber?.message} />} />
      <Controller name="siteSurveyDate" control={control} render={({ field }) => <FloatingDateInput {...field} label="Site Survey Date" error={!!errors?.siteSurveyDate} helperText={errors?.siteSurveyDate?.message} />} />
      <Controller name="warrantyStartDate" control={control} render={({ field }) => <FloatingDateInput {...field} label="Warranty Start Date" error={!!errors?.warrantyStartDate} helperText={errors?.warrantyStartDate?.message} />} />
      <Controller name="activationDate" control={control} render={({ field }) => <FloatingDateInput {...field} label="Activation Date" error={!!errors?.activationDate} helperText={errors.activationDate?.message} />} />
      <Controller name="warrantyPeriod" control={control} render={({ field }) => <FloatInput {...field} label="Warranty Period (In months)" error={!!errors?.warrantyPeriod} helperText={errors?.warrantyPeriod?.message} />} />
      <Controller name="registrationStatus" control={control} render={({ field }) => <FloatingSelect {...field} label="Registration Status" options={registrationStatusOptions} error={!!errors?.registrationStatus} helperText={errors?.registrationStatus?.message} />} />
      <Controller name="businessModel" control={control} render={({ field }) => <FloatingSelect {...field} label="Business Model" options={businessModelOptions} error={!!errors?.businessModel} helperText={errors?.businessModel?.message} />} />
      <Controller name="securityProfile" control={control} render={({ field }) => <FloatingSelect {...field} label="Security Profile" options={securityProfileOptions} error={!!errors?.securityProfile} helperText={errors?.securityProfile?.message} />} />

      {/* Vendor */}
      <Controller
        name="vendorId"
        control={control}
        render={({ field }) => (
          <FloatingSelect
            {...field}
            label="Select Vendor"
            options={organizations?.filter(org => org.orgType === 'VENDOR')?.map(vendor => ({
              label: vendor.orgName || vendor.organisation,
              value: vendor.orgId,
            })) || []}
            onChange={(e) => {
              field.onChange(e);
              const selectedVendor = organizations.find(org => org.orgId === e.target.value);
              setValue('vendorId', selectedVendor?.orgId || '');
              setValue('vendor', selectedVendor?.orgName || '');
            }}
            error={!!errors?.vendorId}
            helperText={errors?.vendorId?.message}
          />
        )}
      />

      {/* Commission Mode */}
      <Controller
        name="commissionMode"
        control={control}
        render={({ field }) => (
          <div className="col-span-1 flex items-center gap-3">
            <input
              type="checkbox"
              id="commissionMode"
              {...field}
              className="w-5 h-5"
            />
            <label htmlFor="commissionMode" className={`text-sm font-medium ${darkMode ? 'text-white' : 'text-gray-700'}`}>
              Commission Mode
            </label>
          </div>
        )}
      />
    </div>
  );
});

AddChargeStation.displayName = 'AddChargeStation';

export default AddChargeStation;
