import React, { useState, useEffect } from 'react';
import { TbDeviceLandlinePhone } from 'react-icons/tb';
import { useTheme, useMediaQuery } from '@mui/material';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import CustomButton from '../../components/CustomButton';
import UpdateFloatingSelectBox from '../../components/inputs/UpdateFloatingSelectBox';
import UpdateFloatingInputBox from '../../components/inputs/UpdateFloatingInputBox';
import UpdateElectricityCost from './UpdateElectricityCost';
import UpdateRateEntries from './UpdateRateEntries';
import { updateTariff } from '../../hooks/tariffActions';
// import { updateTariff } from '../../../hooks/tariffActions';

const UpdatedTarrifForm = ({
  organizations = [],
  tariff,
  isEditable,
  isEditableByRole,
  setIsEditable,
  userRoles,
}) => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    orgId: '',
    orgName: '',
    rateCard: '',
    rateUnit: '',
    connectionFee: '',
    minimumBalance: '',
    taxRate: 18,
  });

  const [rateEntriesData, setRateEntriesData] = useState([]);
  const [electricityCostData, setElectricityCostData] = useState([]);
  const [errors, setErrors] = useState({});

  const handleCancel = () => {
    setIsEditable(false);
  };
  useEffect(() => {
    if (tariff) {
      setFormData({
        orgId: tariff.orgId,
        orgName: tariff.orgName,
        rateCard: tariff.rateCard,
        rateUnit: tariff.rateUnit,
        connectionFee: tariff.connectionFee,
        minimumBalance: tariff.minimumBalance,
        taxRate: tariff.taxRate || 18,
      });

      setRateEntriesData(tariff.rateEntries || []);
      setElectricityCostData(tariff.electricityCosts || []);
    }
  }, [tariff]);

  const orgOptions = organizations.map((org) => ({
    label: org.organisation || org.orgName,
    value: org.orgId,
  }));

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: false }));
    }
  };

  const validateForm = () => {
    const newErrors = {
      orgId: !formData.orgId,
      rateCard: !formData.rateCard,
      rateUnit: !formData.rateUnit,
    };
    setErrors(newErrors);
    return !Object.values(newErrors).some(Boolean);
  };

const handleSubmit = async (e) => {
  e.preventDefault();
  if (!validateForm()) return;

  const payload = {
    orgId: formData.orgId,
    orgName: formData.orgName,
    rateCard: formData.rateCard,
    rateUnit: formData.rateUnit,
    connectionFee: parseFloat(formData.connectionFee) || 0,
    minimumBalance: formData.minimumBalance,
    consumerNumber: formData.minimumBalance,
    taxRate: formData.taxRate,
    status: 'ACTIVE',
    updatedBy: 'SYSTEM',
    electricityCosts: electricityCostData.map(({ id, ...rest }) => ({
      ...rest,
      rate: parseFloat(rest.rate) || 0,
    })),
    rateEntries: rateEntriesData.map(({ id, ...rest }) => ({
      ...rest,
      rate: parseFloat(rest.rate) || 0,
    })),
  };

  try {
    const result = await dispatch(updateTariff({ tariffId: tariff.tariffId, updatedData: payload }));
    if (updateTariff.fulfilled.match(result)) {
      toast.success('Tariff updated successfully!');
      setIsEditable(false);
    } else {
      throw new Error(result.payload || 'Unknown error');
    }
  } catch (err) {
    toast.error(`Error: ${err.message}`);
  }
};

  return (
    <div className="p-1 md:p-4 relative">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4 md:p-6 bg-white rounded-lg shadow">
          <div className="md:col-span-3 flex items-center gap-3 text-green-600">
            <TbDeviceLandlinePhone size={isSmallScreen ? 22 : 25} />
            <h2 className="font-semibold text-lg md:text-xl">Update Rate Card</h2>
          </div>

          <UpdateFloatingSelectBox
            label="Organisation *"
            name="orgId"
            value={formData.orgId}
            options={orgOptions}
            onChange={handleChange}
            disabled={!isEditable}
            error={errors.orgId}
            helperText={errors.orgId ? 'Organisation is required' : ''}
          />

          <UpdateFloatingInputBox
            label="Rate Card *"
            name="rateCard"
            value={formData.rateCard}
            onChange={handleChange}
            disabled={!isEditable}
            error={errors.rateCard}
            helperText={errors.rateCard ? 'Rate Card is required' : ''}
            inputProps={{ maxLength: 20 }}
          />

          <UpdateFloatingSelectBox
            label="Rate Unit *"
            name="rateUnit"
            value={formData.rateUnit}
            onChange={handleChange}
            options={[
              { value: 'perKwh', label: 'per kWh' },
              { value: 'perMinute', label: 'per Minute' },
            ]}
            disabled={!isEditable}
            error={errors.rateUnit}
            helperText={errors.rateUnit ? 'Rate Unit is required' : ''}
          />

          <UpdateFloatingInputBox
            label="Electricity Provider"
            name="connectionFee"
            value={formData.connectionFee}
            onChange={handleChange}
            type="number"
            disabled={!isEditable}
          />

          <UpdateFloatingInputBox
            label="Consumer Number"
            name="minimumBalance"
            value={formData.minimumBalance}
            onChange={handleChange}
            type="number"
            disabled={!isEditable}
          />

          <UpdateFloatingInputBox
            label="Applicable Tax Rate (%)"
            name="taxRate"
            value={formData.taxRate}
            onChange={() => {}}
            type="number"
            disabled
            helperText="Fixed at 18%"
          />
        </div>

        {/* Optional rate entries & cost table here */}

      {/* <UpdateElectricityCost data={electricityCostData} setData={setElectricityCostData} /> */}
<UpdateRateEntries
  data={rateEntriesData}
  setData={setRateEntriesData}
  isEditable={isEditable}
/>

<UpdateElectricityCost
  data={electricityCostData}
  setData={setElectricityCostData}
  isEditable={isEditable}
/>

        <div className="flex flex-col sm:flex-row justify-end gap-3 pt-4">
          {/* ACTION BUTTONS */}
        {isEditable && isEditableByRole && (
          <div className="flex flex-wrap justify-center gap-4 mt-6">
            <CustomButton type="submit" color="success" >
              {/* {loading ? "Updating..." : "Update"} */}Update
            </CustomButton>
            <CustomButton type="button" color="warning" onClick={handleCancel}>
              Cancel
            </CustomButton>
           
          </div>
        )}
        </div>
      </form>
    </div>
  );
};

export default UpdatedTarrifForm;
