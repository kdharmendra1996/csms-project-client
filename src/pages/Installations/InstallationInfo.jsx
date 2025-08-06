import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';

import { BsEvStationFill } from 'react-icons/bs';
import { FaTools, FaMapMarkerAlt } from 'react-icons/fa';

import FloatInput from '../../components/inputs/MUI/FloatInput';
import FloatingSelect from '../../components/inputs/MUI/FloatingSelect';
import FloatingDateInput from '../../components/inputs/MUI/FloatingDateInput';
import { installationSchema } from '../../validations/installationSchema';
import CustomButton from '../../components/CustomButton';
import { useNavigate } from 'react-router-dom';

const TypeOptions = [
  { label: 'Yes', value: 'Yes' },
  { label: 'No', value: 'No' },
];



const InstallationInfo = () => {
    const navigate = useNavigate();
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(installationSchema),
  });

  const onSubmit = (data) => {
    console.log('Form submitted:', data);
  };

  const renderErrorBadge = (fields) =>
    fields.some((field) => errors[field]) && (
      <span className="bg-orange-100 text-orange-600 text-[10px] font-medium px-2 py-1 rounded-full">
        Required information is missing!
      </span>
    );


    const handleCancel=()=>{
        navigate("/dashboard/charge-stations")
    }
  return (
    <section className="space-y-6">
      <form className='gap-8 bg-white shadow space-y-2 mt-4 rounded' onSubmit={handleSubmit(onSubmit)}>

        {/* Installation Details */}
        <section className="p-6">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <BsEvStationFill size={20} className="text-green-600" />
              <h4 className="text-base font-semibold text-black">Installation Details</h4>
            </div>
            {renderErrorBadge(['ipName', 'ipContact', 'ipEmail', 'gstNumber', 'installationDate', 'orgType'])}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-5">
            <Controller name="ipName" control={control} render={({ field }) => (
              <FloatInput label="IP Name*" {...field} error={!!errors.ipName} helperText={errors.ipName?.message} />
            )} />
            <Controller name="ipContact" control={control} render={({ field }) => (
              <FloatInput label="IP Contact Number*" {...field} error={!!errors.ipContact} helperText={errors.ipContact?.message} />
            )} />
            <Controller name="ipEmail" control={control} render={({ field }) => (
              <FloatInput label="IP Email*" {...field} error={!!errors.ipEmail} helperText={errors.ipEmail?.message} />
            )} />
            <Controller name="gstNumber" control={control} render={({ field }) => (
              <FloatInput label="GST Number*" {...field} error={!!errors.gstNumber} helperText={errors.gstNumber?.message} />
            )} />
            <Controller name="installationDate" control={control} render={({ field }) => (
              <FloatingDateInput label="Installation Date*" {...field} error={!!errors.installationDate} helperText={errors.installationDate?.message} />
            )} />
            <Controller name="orgType" control={control} render={({ field }) => (
              <FloatingSelect label="Type*" {...field} options={ TypeOptions} error={!!errors.orgType} errorMessage={errors.orgType?.message} />
            )} />
          </div>
        </section>

        {/* Material Details */}
        <section className="p-6">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <FaTools size={18} className="text-green-600" />
              <h4 className="text-base font-semibold text-black">Material Details</h4>
            </div>
            {renderErrorBadge(['mcb', 'cableType', 'cableLength', 'cableMake', 'inputCableSpecs', 'submeter'])}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-5">
            <Controller name="mcb" control={control} render={({ field }) => (
              <FloatInput label="MCB*" {...field} error={!!errors.mcb} helperText={errors.mcb?.message} />
            )} />
            <Controller name="cableType" control={control} render={({ field }) => (
              <FloatInput label="Cable Type*" {...field} error={!!errors.cableType} helperText={errors.cableType?.message} />
            )} />
            <Controller name="cableLength" control={control} render={({ field }) => (
              <FloatInput label="Cable Length*" {...field} error={!!errors.cableLength} helperText={errors.cableLength?.message} />
            )} />
            <Controller name="cableMake" control={control} render={({ field }) => (
              <FloatInput label="Cable Make*" {...field} error={!!errors.cableMake} helperText={errors.cableMake?.message} />
            )} />
            <Controller name="inputCableSpecs" control={control} render={({ field }) => (
              <FloatInput label="Input Meter Cable Specifications*" {...field} error={!!errors.inputCableSpecs} helperText={errors.inputCableSpecs?.message} />
            )} />
            <Controller name="submeter" control={control} render={({ field }) => (
              <FloatingSelect label="Submeter*" {...field} options={ TypeOptions} error={!!errors.submeter} errorMessage={errors.submeter?.message} />
            )} />
          </div>
        </section>

        {/* Location Details */}
        <section className="p-6">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <FaMapMarkerAlt size={18} className="text-green-600" />
              <h4 className="text-base font-semibold text-gray-900">Location Details</h4>
            </div>
            {renderErrorBadge(['basement', 'pole', 'civilWork', 'conpy'])}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-5">
            <Controller name="basement" control={control} render={({ field }) => (
              <FloatInput label="Basement*" {...field} error={!!errors.basement} helperText={errors.basement?.message} />
            )} />
            <Controller name="pole" control={control} render={({ field }) => (
              <FloatInput label="Pole*" {...field} error={!!errors.pole} helperText={errors.pole?.message} />
            )} />
            <Controller name="civilWork" control={control} render={({ field }) => (
              <FloatingSelect label="Civil Work*" {...field} options={ TypeOptions} error={!!errors.civilWork} errorMessage={errors.civilWork?.message} />
            )} />
            <Controller name="conpy" control={control} render={({ field }) => (
              <FloatingSelect label="Conpy*" {...field} options={ TypeOptions} error={!!errors.conpy} errorMessage={errors.conpy?.message} />
            )} />
          </div>
        </section>

        <div className="text-right px-6 py-4 gap-4">
             <CustomButton color='warning' onClick={handleCancel} type="button" >
            Cancel
          </CustomButton>
          <CustomButton color='success' type="submit" >
            Submit
          </CustomButton>
        </div>
      </form>
    </section>
  );
};

export default InstallationInfo;
