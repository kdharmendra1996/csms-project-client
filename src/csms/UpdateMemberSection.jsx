import React, { useEffect, useState, Fragment, useContext } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch, useSelector } from 'react-redux';
import * as yup from 'yup';
import { toast } from 'react-toastify';
import CustomButton from '../components/CustomButton';
import { fetchMemberDetails, updateMember } from '../hooks/csms/thunk/memberThunks';
import UpdateFloatingInputBox from '../components/inputs/UpdateFloatingInputBox';
import EditButton from '../components/EditButton';
import Accordion from '../components/Accordion/Accordion';
import Breadcrumb from '../components/Breadcrumb';
import { SiParrotsecurity } from 'react-icons/si';
import { FaBan, FaBuilding } from 'react-icons/fa';
import { DarkModeContext } from '../theme/DarkModeContext';
import { FaUserEdit } from "react-icons/fa";
import { useParams } from 'react-router-dom';
import { fetchAllIdTags } from '../hooks/csms/thunk/ocppTagThunk';
import UpdateFloatingSelectBox from '../components/inputs/UpdateFloatingSelectBox';

const schema = yup.object().shape({
  firstName: yup.string().required('First name is required'),
  lastName: yup.string().required('Last name is required'),
  birthDay: yup.date().typeError('Valid birth date required').nullable(),
  sex: yup.string().oneOf(['MALE', 'FEMALE', 'OTHER'], 'Invalid gender').nullable(),
  //phone: yup.string().matches(/^[0-9]{10}$/, 'Must be a valid 10-digit number'),
  email: yup.string().email('Invalid email address'),
  note: yup.string().nullable(),
  idTag: yup.string().required('ID Tag is required'),
  address: yup.object().shape({
    street: yup.string().nullable(),
    houseNumber: yup.string().nullable(),
    zipCode: yup.string().nullable(),
    city: yup.string().nullable(),
    state: yup.string().nullable(),
    country: yup.string().nullable(),
  }),
});

const UpdateMemberSection = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { darkMode } = useContext(DarkModeContext);
  const { userInfo } = useSelector((state) => state.user);
  const { memberDetails } = useSelector((state) => state.members);

  const [isAOpen, setIsAOpen] = useState(false);
  const [isEditable, setIsEditable] = useState(false);

  const userRole = userInfo?.jwtRoles || [];
  const canEdit = userRole.includes("SUPER_ADMIN") || userRole.includes("ADMIN");
 const { tag, tagsid } = useSelector((state) => state.ocppTagId);
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      firstName: '',
      lastName: '',
      birthDay: '',
      sex: '',
      phone: '',
      email: '',
      note: '',
      idTag: '',
      address: {
        street: '',
        houseNumber: '',
        zipCode: '',
        city: '',
        state: '',
        country: ''
      }
    }
  });

  useEffect(() => {
    if (id) dispatch(fetchMemberDetails(id));
  }, [id]);

  useEffect(() => {
    if (memberDetails?.user) {
      reset({
        ...memberDetails.user,
        birthDay: memberDetails.user.birthDay?.slice(0, 10) || '',
        sex: memberDetails.user.sex || '',
        idTag: memberDetails.user.idTag || '',
        address: {
          street: memberDetails.address?.street || '',
          houseNumber: memberDetails.address?.houseNumber || '',
          zipCode: memberDetails.address?.zipCode || '',
          city: memberDetails.address?.city || '',
          state: memberDetails.address?.state || '',
          country: memberDetails.address?.country || ''
        }
      });
    }
  }, [memberDetails, reset]);

  const onSubmit = async (data) => {
    try {
      await dispatch(updateMember({ userId:id, ...data }));
      setIsEditable(false);
    } catch (error) {
      toast.error('Failed to update member');
    }
  };

    useEffect(() => {
      dispatch(fetchAllIdTags());
    }, [dispatch]);

  const handleDelete = () => {
    toast.info("Delete handler not implemented");
  };

  const handleDisableUser = () => {
    console.log("User disabled");
    toast.info("Disable logic not implemented yet");
  };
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
  

  return (
    <Fragment>
      <div className="relative min-h-screen overflow-hidden bg-gray-100">
        {!darkMode && <div className="triangle-half absolute inset-0 z-0" />}
        <div className="relative z-10 p-4 md:p-6 lg:p-8 dark:bg-gradient-to-br from-blue-950 to-blue-700 text-white">
          <Breadcrumb
            paths={[
              { label: "Dashboard", to: "/dashboard" },
              { label: "Update User", to: "/dashboard/members" },
              { label: "Members" },
            ]}
          />

          <div className="mt-8">
            <div className="flex justify-between items-center gap-2 mb-6">
              <div className="flex items-center gap-2 t-1">
                <FaUserEdit size={21} className="ms-12" />
                <h3 className="text-lg font-semibold heading-1 t-1">Member Information</h3>
              </div>
              {canEdit && !isEditable && (
                <EditButton type="button" color="success" onClick={() => setIsEditable(true)}>
                  Edit Mamber
                </EditButton>
              )}
            </div>

            <section className="w-full max-w-6xl mx-auto p-6 space-y-6 dark:bg-gray-900">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-white p-4">
                  {[
                    { label: 'First Name', name: 'firstName', type: 'text' },
                    { label: 'Last Name', name: 'lastName', type: 'text' },
                    { label: 'Birth Date', name: 'birthDay', type: 'date' },
                    { label: 'Sex (M/F/O)', name: 'sex', type: 'text' },
                    { label: 'Phone', name: 'phone', type: 'text' },
                    { label: 'Email', name: 'email', type: 'email' },
                    // { label: 'ID Tag', name: 'idTag', type: 'text' },
                    { label: 'Note', name: 'note', type: 'text' },
                  ].map(({ label, name, type }) => (
                    <Controller
                      key={name}
                      name={name}
                      control={control}
                      render={({ field }) => (
                        <UpdateFloatingInputBox
                          label={label}
                          name={field.name}
                          value={field.value}
                          onChange={field.onChange}
                          disabled={!isEditable}
                          type={type}
                          error={errors[name]?.message}
                        />
                      )}
                    />

                  ))}
                   {renderSelect('ID Tag', 'idTag', parentOptions)}
                </div>

                <div className="bg-white dark:bg-blue-900 rounded-lg">
                  <Accordion
                    isOpen={isAOpen}
                    toggle={() => setIsAOpen(!isAOpen)}
                    icon={<SiParrotsecurity size={16} />}
                    title="Address"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {[
                        { label: 'Street', name: 'address.street' },
                        { label: 'House Number', name: 'address.houseNumber' },
                        { label: 'Zip Code', name: 'address.zipCode' },
                        { label: 'City', name: 'address.city' },
                        { label: 'State', name: 'address.state' },
                        { label: 'Country', name: 'address.country' },
                      ].map(({ label, name }) => (
                        <Controller
                          key={name}
                          name={name}
                          control={control}
                          render={({ field }) => (
                            <UpdateFloatingInputBox
                              label={label}
                              name={field.name}
                              value={field.value}
                              onChange={field.onChange}
                              disabled={!isEditable}
                              type="text"
                              error={errors?.address?.[name.split('.')[1]]?.message}
                            />
                          )}
                        />
                      ))}
                    </div>
                  </Accordion>
                </div>

                <div className="bg-white dark:bg-blue-900 p-4 rounded-xl shadow mt-4">
                  <h4 className="text-lg mb-2 font-semibold text-black dark:text-white">Action</h4>
                  <div className=" items-center gap-4">
                    <p className="flex items-center text-sm text-gray-700 dark:text-gray-300 gap-1">
                      Disable user from signing in on the platform
                    </p>
                    <button
                      type="button"
                      onClick={handleDisableUser}
                      className="px-1 py-1 flex gap-1 mt-4 text-sm font-medium bg-red-600 text-white rounded hover:bg-red-700 transition duration-200"
                    >
                       <FaBan size={18}  /> Disable User
                    </button>
                  </div>
                </div>

                {canEdit && isEditable && (
                  <div className="flex justify-end gap-3 pt-4">
                    <CustomButton type="submit" color="success">Update</CustomButton>
                    <CustomButton type="button" color="warning" onClick={() => setIsEditable(false)}>Cancel</CustomButton>
                    <CustomButton type="button" color="error" onClick={handleDelete}>Delete</CustomButton>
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

export default UpdateMemberSection;
