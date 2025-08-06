import React, { useEffect, useState } from 'react';
import { Modal, ModalHeader, ModalBody, ModalFooter } from 'flowbite-react';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch, useSelector } from 'react-redux';
import * as yup from 'yup';
import { toast } from 'react-toastify';
import CustomButton from '../components/CustomButton';
import { updateMember } from '../hooks/csms/thunk/memberThunks';
import UpdateFloatingInputBox from '../components/inputs/UpdateFloatingInputBox';
import EditButton from '../components/EditButton';
import Accordion from '../components/Accordion/Accordion';
import { SiParrotsecurity } from 'react-icons/si';
import { FaBan } from "react-icons/fa";
const schema = yup.object().shape({
  firstName: yup.string().required('First name is required'),
  lastName: yup.string().required('Last name is required'),
  birthDay: yup.date().typeError('Valid birth date required').nullable(),
  sex: yup.string().oneOf(['M', 'F', 'O'], 'Invalid gender').nullable(),
  phone: yup.string().matches(/^[0-9]{10}$/, 'Must be a valid 10-digit number'),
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

const handleDisableUser = () => {
  // Example logic: call an API or update state
  console.log("User disabled");
  // Add actual logic here
};

const UpdateMemberModal = ({ isOpen, onClose, member }) => {
  const dispatch = useDispatch();
  const { userInfo } = useSelector((state) => state.user);
    const [isAOpen, setIsAOpen] = useState(false);
    const userRole = userInfo?.jwtRoles || [];
    
  
    const canEdit = userRole.includes("SUPER_ADMIN") || userRole.includes("ADMIN");
  const [isEditable, setIsEditable] = useState(false);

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
  if (member) {
    reset({
      ...member,
      birthDay: member.birthDay ? member.birthDay.slice(0, 10) : '',
      sex: member.sex || '',
      address: {
        street: member.address?.street || '',
        houseNumber: member.address?.houseNumber || '',
        zipCode: member.address?.zipCode || '',
        city: member.address?.city || '',
        state: member.address?.state || '',
        country: member.address?.country || '',
      }
    });
  }
}, [member, reset]);


  const onSubmit = async (data) => {
    try {
      await dispatch(updateMember({ userId: member.userId, ...data }));
      toast.success('Member updated successfully');
      onClose();
    } catch (error) {
      toast.error('Failed to update member');
    }
  };

  const handleDelete = () => {
    toast.info("Delete handler not implemented");
  };

  return (
    <Modal
      show={isOpen}
      onClose={onClose}
      size="4xl"
      className="[&>div]:!max-w-6xl"
    >
      <ModalHeader className='flex'>
        <h2 className="text-lg font-semibold text-green-600">Update Member</h2>
        {canEdit && !isEditable && (
          <div className="ml-auto">
            <EditButton
              type="button"
              color="success"
              onClick={() => setIsEditable(true)}
              className="w-full md:w-auto"
            >
              Edit Operator
            </EditButton>
          </div>
        )}
      </ModalHeader>

      <ModalBody className="space-y-4 p-6">
        <form onSubmit={handleSubmit(onSubmit)}>
       <div  className="grid grid-cols-1 md:grid-cols-2 gap-4">
           {[
            { label: 'First Name', name: 'firstName', type: 'text' },
            { label: 'Last Name', name: 'lastName', type: 'text' },
            { label: 'Birth Date', name: 'birthDay', type: 'date' },
            { label: 'Sex (M/F/O)', name: 'sex', type: 'text' },
            { label: 'Phone', name: 'phone', type: 'text' },
            { label: 'Email', name: 'email', type: 'email' },
            { label: 'ID Tag', name: 'idTag', type: 'text' },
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

       </div>
          <div className="mt-6 max-w-5xl mx-auto relative bg-white dark:bg-blue-900 rounded-lg">
           <Accordion
  isOpen={isAOpen}
  toggle={() => setIsAOpen(!isAOpen)}
  icon={<SiParrotsecurity size={16} />}
  title="Address"
>
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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

        

<div className="mt-6 max-w-5xl mx-auto bg-white dark:bg-blue-900 p-4 rounded-xl shadow">
  <h4 className="text-md mb-2 font-semibold text-black dark:text-white">Action</h4> 
  
  <div className="flex items-center justify-between">
    <p className="flex items-center text-xs text-gray-700 dark:text-gray-300 gap-1">
      <FaBan size={16} className="text-green-600" />
      Disable user from signing in on the platform
    </p>

    <button
      onClick={handleDisableUser}
      className="px-3 py-1 text-xs font-medium bg-red-600 text-white rounded hover:bg-red-700 transition duration-200"
    >
      Disable User
    </button>
  </div>
</div>

          {canEdit && isEditable && (
            <div className="md:col-span-2 flex justify-end gap-3 pt-4">
              <CustomButton type="submit" color="success">Update</CustomButton>
              <CustomButton type="button" color="warning" onClick={() => setIsEditable(false)}>Cancel</CustomButton>
              <CustomButton type="button" color="error" onClick={handleDelete}>Delete</CustomButton>
            </div>
          )}
        </form>
      </ModalBody>
    </Modal>
  );
};

export default UpdateMemberModal;
