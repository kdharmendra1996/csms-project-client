
// NewTarrifForm.js
import React, { useState, useEffect, useContext } from 'react';
import { TbDeviceLandlinePhone } from 'react-icons/tb';
import ElectricityCost from './ElectricityCost';
import RateEntries from './RateEntries';
import FloatingSelect from '../../../components/inputs/FloatingSelect';
import FloatInput from '../../../components/inputs/FloatInput';
import CustomButton from '../../../components/CustomButton';
import { useTheme, useMediaQuery } from '@mui/material';
import RateCalculationTable from './RateCalculationTable';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { createTariff } from '../../../hooks/tariffActions';
import { useNavigate } from 'react-router-dom';
import { tariffSchema } from '../../../validations/validationSchema';
import { DarkModeContext } from '../../../theme/DarkModeContext';


const getOrgPrefix = (name) => {
  if (!name) return '';
  return name
    .split(' ')
    .map(word => word[0]?.toUpperCase())
    .filter(Boolean)
    .slice(0, 5)
    .join('');
};

const NewTarrifForm = ({ organizations }) => {
  const { darkMode } = useContext(DarkModeContext);
  
  const theme = useTheme();
  const navigate=useNavigate();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));
const dispatch = useDispatch();
  const [formData, setFormData] = useState({
    orgId: '',
    orgName: '',
    tariff: {
      rateCard: '',
      rateUnit: '',
      connectionFee: '',
      minimumBalance: '',
      taxRate: 18,
    },
  });

  const [rateEntriesData, setRateEntriesData] = useState([]);
  const [electricityCostData, setElectricityCostData] = useState([
     {
    id: 1,
    name: 'Electricity',
    type: 'perKwh',
    rate: 0,
    sameForHour: false,
    startHour: '',
    endHour: '',
    comment: '',
    isNew: true,
  },
  ]);


  const [orgPrefix, setOrgPrefix] = useState('');
  const [errors, setErrors] = useState({
    orgId: false,
    rateCard: false,
    rateUnit: false,
  });

  const orgOptions = organizations?.map((org) => ({
    label: org.organisation || org.orgName,
    value: org.orgId,
  })) || [];

  useEffect(() => {
    if (formData.orgName) {
      setOrgPrefix(getOrgPrefix(formData.orgName));
    }
  }, [formData.orgName]);

  const handleTariffChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      tariff: {
        ...prev.tariff,
        [name]: value,
      },
    }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: false }));
    }
  };

  const validateForm = async () => {
  const newErrors = {
    orgId: !formData.orgId,
    rateCard: !formData.tariff.rateCard,
    rateUnit: !formData.tariff.rateUnit,
    consumerNumber: !formData.tariff.consumerNumber,
    taxRate: !formData.tariff.taxRate,
  };
  setErrors(newErrors);

  try {
    await tariffSchema.validate(
      {
        ...formData.tariff,
        orgId: formData.orgId,
      },
      { abortEarly: false }
    );
    return true;
  } catch (validationErrors) {
    const mapped = {};
    validationErrors.inner.forEach((err) => {
      mapped[err.path] = err.message;
    });
    setErrors((prev) => ({ ...prev, ...mapped }));
    return false;
  }
};

  const handleOrgChange = (e) => {
    const selectedOrgId = e.target.value;
    const selectedOrg = organizations.find(org => org.orgId === selectedOrgId);
    const orgName = selectedOrg?.organisation || selectedOrg?.orgName || '';

    setFormData((prev) => ({
      ...prev,
      orgId: selectedOrgId,
      orgName,
    }));

    if (errors.orgId) {
      setErrors((prev) => ({ ...prev, orgId: false }));
    }
  };


const handleSubmit = async (e) => {
  e.preventDefault();

  if (!validateForm()) return;

const payload = {
  orgId: formData.orgId,
  orgName: formData.orgName,
  rateCard: `${orgPrefix}-${formData.tariff.rateCard}`,
  rateUnit: formData.tariff.rateUnit,
  connectionFee: parseFloat(formData.tariff.connectionFee) || 0,
  minimumBalance: formData.tariff.minimumBalance,
  consumerNumber: formData.tariff.minimumBalance,
  taxRate: 18,
  status: 'ACTIVE',
  createdBy: 'SYSTEM',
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
    const resultAction = await dispatch(createTariff(payload));
   
    if (createTariff.fulfilled.match(resultAction)) {
      toast.success('Tariff created successfully!');
      navigate("/dashboard/tarrif")
      // Optional: Reset form or redirect
    } else {
      throw new Error(resultAction.payload || 'Unknown error');
    }
  } catch (err) {
    toast.error(`Error: ${err.message || 'Something went wrong'}`);
  }
};

  const handleCancelButton = () => {
    if (window.confirm('Are you sure you want to cancel? All changes will be lost.')) {
      setFormData({
        orgId: '',
        orgName: '',
        tariff: {
          rateCard: '',
          rateUnit: '',
          connectionFee: '',
          minimumBalance: '',
          taxRate: 18,
        },
      });
      setOrgPrefix('');
      setRateEntriesData([]);
      setElectricityCostData([]);
      setErrors({ orgId: false, rateCard: false, rateUnit: false });
    }
  };

  const handleRateCardChange = (e) => {
    const input = e.target.value;
    const expectedPrefix = `${orgPrefix}-`;
    const suffix = input.startsWith(expectedPrefix)
      ? input.slice(expectedPrefix.length)
      : input;

    setFormData((prev) => ({
      ...prev,
      tariff: {
        ...prev.tariff,
        rateCard: suffix.replace(/[^a-zA-Z0-9]/g, ''),
      },
    }));

    if (errors.rateCard) {
      setErrors((prev) => ({ ...prev, rateCard: false }));
    }
  };

  return (
    <div className="p-1 md:p-4 relative">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4 md:p-6 bg-white rounded-lg shadow">
          <div className="md:col-span-2 lg:col-span-3 flex items-center gap-3 text-green-600">
            <div className={`p-2 rounded-lg ${darkMode ? 'bg-blue-800' : 'bg-green-50'}`}>
              <TbDeviceLandlinePhone size={isSmallScreen ? 22 : 25} />
                    </div>
           
            <h2 className="font-semibold text-lg text-black md:text-xl">Rate Card Information</h2>
          </div>

          <FloatingSelect
            label="Organisation *"
            name="organisation"
            value={formData.orgId}
            options={orgOptions}
            onChange={handleOrgChange}
            disabled={!!formData.locationId}
            variant="standard"
            error={errors.orgId}
            helperText={errors.orgId ? 'Organisation is required' : ''}
            fullWidth
          />

          <FloatInput
            label="Rate Card *"
            name="rateCard"
            value={`${orgPrefix}-${formData.tariff.rateCard}`}
            onChange={handleRateCardChange}
            variant="standard"
            error={errors.rateCard}
            helperText={errors.rateCard ? 'Rate Card is required' : ''}
            fullWidth
            inputProps={{ maxLength: 20, pattern: '[A-Za-z0-9-]+' }}
          />

          <FloatingSelect
            label="Rate Unit *"
            name="rateUnit"
            value={formData.tariff.rateUnit}
            options={[
              { value: 'perKwh', label: 'per kWh' },
              { value: 'perMinute', label: 'per Minute' },
            ]}
            onChange={handleTariffChange}
            variant="standard"
            error={errors.rateUnit}
            helperText={errors.rateUnit ? 'Rate Unit is required' : ''}
            fullWidth
          />

          <FloatInput
            label="Electricity Provider"
            name="connectionFee"
            value={formData.tariff.connectionFee}
            onChange={handleTariffChange}
            variant="standard"
            fullWidth
            type="number"
          />

     
  <FloatInput
  label="Consumer Number *"
  name="consumerNumber"
  value={formData.tariff.consumerNumber}
  onChange={handleTariffChange}
  variant="standard"
  fullWidth
  type="text"
  error={errors.consumerNumber}
  helperText={errors.consumerNumber}
/>

<FloatInput
  label="Applicable Tax Rate (%) *"
  name="taxRate"
  value={formData.tariff.taxRate}
  onChange={handleTariffChange}
  variant="standard"
  fullWidth
  type="number"
  error={errors.taxRate}
  helperText={errors.taxRate}
/>


        </div>

        <div className="space-y-6">
          <ElectricityCost data={electricityCostData} setData={setElectricityCostData} />
          <RateEntries data={rateEntriesData} setData={setRateEntriesData} />
          <RateCalculationTable />
        </div>

        <div className="flex flex-col sm:flex-row justify-end gap-3 pt-4">
          <CustomButton
            type="button"
            color="warning"
            onClick={handleCancelButton}
            size={isSmallScreen ? 'small' : 'medium'}
            fullWidth={isSmallScreen}
          >
            Cancel
          </CustomButton>
          <CustomButton
            type="submit"
            color='success'
            size={isSmallScreen ? 'small' : 'medium'}
            fullWidth={isSmallScreen}
          >
            Create Rate Card
          </CustomButton>
        </div>
      </form>
    </div>
  );
};

export default NewTarrifForm;
