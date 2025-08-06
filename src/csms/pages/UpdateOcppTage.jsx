import React, { Fragment, useContext, useEffect, useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { toast } from 'react-toastify';
import UpdateFloatingInputBox from '../../components/inputs/UpdateFloatingInputBox';
import UpdateFloatingSelectBox from '../../components/inputs/UpdateFloatingSelectBox';
import CustomButton from '../../components/CustomButton';
import {
  fetchAllIdTags,
  fetchOcppTagDetails,
  updateOcppTag,
} from '../../hooks/csms/thunk/ocppTagThunk';
import { DarkModeContext } from '../../theme/DarkModeContext';
import Breadcrumb from '../../components/Breadcrumb';
import { BiSolidPurchaseTag } from 'react-icons/bi';
import EditButton from '../../components/EditButton';
import { useParams } from 'react-router-dom';

const schema = yup.object().shape({
  idTag: yup.string().required('ID Tag is required'),
  type: yup.string().required('Type is required'),
  parentIdTag: yup.string().nullable(),
  note: yup.string().nullable(),
  cardNumber: yup.string().nullable(),
  mobileNumber: yup.string().nullable(),
  blocked: yup.boolean().required('Blocked is required'),
  maxActiveTransactionCount: yup
    .number()
    .nullable()
    .transform((value, originalValue) =>
      String(originalValue).trim() === '' ? null : value
    ),
  expiryDate: yup
    .date()
    .nullable()
    .transform((curr, orig) => (orig === '' ? null : curr)),
});

const UpdateOcppTag = ({ onClose }) => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const [isEditable, setIsEditable] = useState(false);
  const { darkMode } = useContext(DarkModeContext);
  const { userInfo } = useSelector((state) => state.user);
  const { tag, tagsid } = useSelector((state) => state.ocppTagId);

  const userRole = userInfo?.jwtRoles || [];
  const canEdit = userRole.includes('SUPER_ADMIN') || userRole.includes('ADMIN');

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      idTag: '',
      type: '',
      parentIdTag: '',
      note: '',
      cardNumber: '',
      mobileNumber: '',
      blocked: false,
      maxActiveTransactionCount: '',
      expiryDate: '',
    },
  });

  useEffect(() => {
    dispatch(fetchOcppTagDetails(id));
  }, [id, dispatch]);

  useEffect(() => {
    dispatch(fetchAllIdTags());
  }, [dispatch]);

  useEffect(() => {
    if (tag) {
      reset({
        idTag: tag.idTag || '',
        type: tag.type || '',
        parentIdTag: tag.parentIdTag || '',
        note: tag.note || '',
        cardNumber: tag.cardNumber || '',
        mobileNumber: tag.mobileNumber || '',
        blocked: !!tag.blocked,
        maxActiveTransactionCount: tag.maxActiveTransactionCount || '',
        expiryDate: tag.expiryDate ? new Date(tag.expiryDate).toISOString().slice(0, 10) : '',
      });
    }
  }, [tag, reset]);

  const typeOptions = [
    { label: 'Virtual', value: 'Virtual' },
    { label: 'Physical', value: 'Physical' },
  ];

  const booleanOptions = [
    { label: 'True', value: true },
    { label: 'False', value: false },
  ];

  const parentOptions =
    Array.isArray(tagsid) && tagsid.length > 0
      ? tagsid.map((t) => ({ label: t, value: t }))
      : [];

  const renderSelect = (label, name, options) => (
    <Controller
      name={name}
      control={control}
      render={({ field }) => (
        <UpdateFloatingSelectBox
          label={label}
          name={field.name}
          value={field.value}
          onChange={field.onChange}
          options={options}
          type="select"
          disabled={!isEditable}
          error={errors[name]?.message}
        />
      )}
    />
  );

  const onSubmit = async (data) => {
    const payload = {
      ...tag,
      ...data,
      expiryDate: data.expiryDate ? new Date(data.expiryDate).getTime() : null,
    };
    try {
      await dispatch(updateOcppTag(payload));
      onClose();
    } catch (error) {
    //   toast.error('Failed to update tag');
    }
  };

  return (
    <Fragment>
      <div className="relative min-h-screen overflow-hidden bg-gray-100">
        {!darkMode && <div className="triangle-half absolute inset-0 z-0" />}
        <div className="relative z-10 p-4 md:p-6 lg:p-8 dark:bg-gradient-to-br from-blue-950 to-blue-700 text-white">
          <Breadcrumb
            paths={[
              { label: 'Dashboard', to: '/dashboard' },
              { label: 'Update Ocpp', to: '/dashboard/members' },
              { label: 'Tags' },
            ]}
          />

          <div className="mt-8">
            <div className="flex justify-between items-center gap-2 mb-6">
              <div className="flex items-center gap-2 t-1">
                <BiSolidPurchaseTag size={21} className="ms-12" />
                <h3 className="text-lg font-semibold heading-1 t-1">Update OCPP Tags</h3>
              </div>
              {canEdit && !isEditable && (
                <EditButton type="button" color="success" onClick={() => setIsEditable(true)}>
                  Edit OCPP
                </EditButton>
              )}
            </div>

            <section className="w-full max-w-6xl mx-auto p-6 space-y-6 dark:bg-gray-900">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-white p-4">
                  {[
                    { name: 'idTag', label: 'ID Tag', type: 'text' },
                    { name: 'mobileNumber', label: 'Mobile Number', type: 'text' },
                    { name: 'expiryDate', label: 'Expiry Date', type: 'date' },
                    { name: 'note', label: 'Note', type: 'text' },
                    { name: 'cardNumber', label: 'Card Number', type: 'text' },
                    {
                      name: 'maxActiveTransactionCount',
                      label: 'Max Transactions',
                      type: 'number',
                    },
                  ].map(({ name, label, type }) => (
                    <Controller
                      key={name}
                      name={name}
                      control={control}
                      render={({ field }) => (
                        <UpdateFloatingInputBox
                          label={label}
                          name={field.name}
                          value={
                            name === 'expiryDate' && field.value
                              ? new Date(field.value).toISOString().slice(0, 10)
                              : field.value
                          }
                          onChange={field.onChange}
                          disabled={!isEditable}
                          type={type}
                          error={errors[name]?.message}
                        />
                      )}
                    />
                  ))}

                  {renderSelect('Parent ID Tag', 'parentIdTag', parentOptions)}
                  {renderSelect('Type', 'type', typeOptions)}
                  {renderSelect('Status', 'blocked', booleanOptions)}
                </div>

                {canEdit && isEditable && (
                  <div className="flex justify-end gap-3 pt-4">
                    <CustomButton type="submit" color="success">
                      Update
                    </CustomButton>
                    <CustomButton type="button" color="warning" onClick={() => setIsEditable(false)}>
                      Cancel
                    </CustomButton>
                    <CustomButton type="button" color="error">
                      Delete
                    </CustomButton>
                  </div>
                )}
              </form>
            </section>
          </div>
        </div>
      </div>
    </Fragment>
  );
};

export default UpdateOcppTag;
