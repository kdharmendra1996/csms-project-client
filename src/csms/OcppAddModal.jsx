import React, { useEffect } from 'react';
import { Modal, ModalBody, ModalFooter, ModalHeader } from "flowbite-react";
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import 'animate.css';
import CustomButton from '../components/CustomButton';
import { MenuItem, TextField } from '@mui/material';
import { addOcppTag, fetchAllIdTags } from '../hooks/csms/thunk/ocppTagThunk';



const schema = yup.object().shape({
  // idTag: yup.string().required("Id Tag is required"),
  parentIdTag: yup.string(),
  expiryDate: yup
    .date()
    .typeError("Valid date required")
    .min(new Date(), "Expiry date must be in the future"),
  maxActiveTransactionCount: yup
    .number()
    .typeError("Must be a number")
    .min(0, "Must be zero or more"),
  note: yup.string(),
  type: yup.string().oneOf(["Virtual", "Physical"], "Select a valid type").required("Type is required"),
  mobileNumber: yup
    .string()
    .matches(/^[0-9]{10}$/, "Must be a valid 10-digit number")
    .required("Mobile number is required"),
  cardNumber: yup.string().nullable(), // Optional field
});

const OcppAddModal = ({ isOpen, onClose }) => {
  const dispatch = useDispatch();
 const { tagsid } = useSelector((state) => state.ocppTagId);
  const {
    control,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      // idTag: '',
      parentIdTag: '',
      expiryDate: '',
      maxActiveTransactionCount: '',
      note: '',
      type: '',
      mobileNumber: '',
      cardNumber: ''
    }
  });
const parentOptions = tagsid || []; // fallback to empty array if undefined

   useEffect(()=>{
          dispatch(fetchAllIdTags)
      },[])

  const onSubmit = async (data) => {
    try {
      await dispatch(addOcppTag(data));
      //toast.success("OCPP Tag added successfully");
      reset();
      onClose();
    } catch (err) {
      //toast.error("Submission failed");
    }
  };

  return (
    <Modal
      show={isOpen}
      onClose={onClose}
      size="7xl"
      className="[&>div]:!max-w-[900px] animate__animated animate__fadeIn"
    >
      <ModalHeader className="bg-white/90 border-b shadow-sm">
        <h2 className="text-xl font-semibold text-green-600">Add OCPP Tag</h2>
        <p className="text-sm mt-2 font-light text-gray-500">Fill out the details below to create a tag.</p>
      </ModalHeader>

      <ModalBody className="bg-white p-8 md:p-10">
        <form onSubmit={handleSubmit(onSubmit)} className="grid gap-6 md:grid-cols-2">
          
          {/* Left Descriptions */}
          <div className="space-y-6">
            {[
              { icon: "🏷️", title: "OCPP ID Tag", desc: "Provide the unique ID tag for identification." },
              { icon: "🔗", title: "Parent ID Tag", desc: "Optional: Select a parent tag if applicable." },
              { icon: "⏰", title: "Expiry Date & Time", desc: "Choose when this tag should expire." },
              { icon: "🔢", title: "Max Active Transaction Count", desc: "Set the max number of concurrent transactions." },
              { icon: "💳", title: "Card Number", desc: "Optional: Enter card/token number for this tag." },
              { icon: "📱", title: "Mobile Number", desc: "Provide 10-digit mobile number of user." },
              { icon: "🧾", title: "Type", desc: "Select Virtual or Physical type of card." },
              { icon: "📝", title: "Misc Note", desc: "Any additional information you want to attach." }
            ].map((item, i) => (
              <div key={i} className="bg-green-50 p-3 rounded-md shadow-sm">
                <h3 className="text-green-700 font-bold text-[12px] mb-2 flex items-center gap-2">
                  {item.icon} {item.title}
                </h3>
                <p className="text-xs text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Right Input Fields */}
          <div className="space-y-6">
            {/* idTag */}
            <div>
              <label className="block text-xs font-bold text-gray-900 mb-1">OCPP ID Tag</label>
              <Controller
                name="idTag"
                control={control}
                render={({ field }) => (
                  <input
                    type="text"
                    {...field}
                    className="w-full px-4 py-2 text-xs  border rounded-md focus:outline-none focus:ring-1 focus:ring-green-500"
                    placeholder="Auto-Generated(ID Tag)"
                    readOnly
                  />
                )}
              />
              {/* {errors.idTag && <p className="text-xs text-red-500 mt-1">{errors.idTag.message}</p>} */}
            </div>

            {/* parentIdTag */}
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Parent ID Tag</label>
            
            <Controller
  name="parentIdTag"
  control={control}
  render={({ field }) => (
    <TextField
      {...field}
      select
      fullWidth
      size="small"
      variant="outlined"
      placeholder="Parent ID tag"
      sx={{
        width: '100%',                  // w-full                        // py-2 = 8px (1 = 8px)
        fontSize: '11px',              // text-xs
        borderRadius: 1,               // rounded-md (1 = 4px)
        '& .MuiOutlinedInput-root': {
          fontSize: '10px',
          padding: '1px 2px',         // ensure internal padding
          borderRadius: '6px',
          '& fieldset': {
            borderColor: '#10b981',    // border-gray-300
          },
          '&:hover fieldset': {
            borderColor: '#10b981',    // hover: focus:ring-green-500
          },
          '&.Mui-focused fieldset': {
            borderColor: '#10b981',    // focus:ring-green-500
            boxShadow: '0 0 0 1px #10b981',
          },
        },
      }}
    >
      <MenuItem sx={{fontSize: '10px',}} value=""><em>None</em></MenuItem>
      {parentOptions.length === 0 ? (
        <MenuItem sx={{fontSize: '10px',}} disabled value="">No Parent Tags Available</MenuItem>
      ) : (
        parentOptions.map((option) => (
          <MenuItem sx={{fontSize: '10px',}} key={option} value={option}>{option}</MenuItem>
        ))
      )}
    </TextField>
  )}
/>


            </div>

            {/* expiryDate */}
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Expiry Date & Time</label>
              <Controller
                name="expiryDate"
                control={control}
                render={({ field }) => (
                  <input
                    type="datetime-local"
                    {...field}
                    className="w-full px-4 text-xs py-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-green-500"
                  />
                )}
              />
              {errors.expiryDate && <p className="text-xs text-red-500 mt-1">{errors.expiryDate.message}</p>}
            </div>

            {/* maxActiveTransactionCount */}
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Max Active Transactions</label>
              <Controller
                name="maxActiveTransactionCount"
                control={control}
                render={({ field }) => (
                  <input
                    type="number"
                    min="0"
                    {...field}
                    className="w-full px-4 text-xs py-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-green-500"
                    placeholder="Max count"
                  />
                )}
              />
              {errors.maxActiveTransactionCount && <p className="text-xs text-red-500 mt-1">{errors.maxActiveTransactionCount.message}</p>}
            </div>

            {/* cardNumber */}
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Card Number</label>
              <Controller
                name="cardNumber"
                control={control}
                render={({ field }) => (
                  <input
                    type="text"
                    {...field}
                    className="w-full px-4 py-2 text-xs border rounded-md focus:outline-none focus:ring-1 focus:ring-green-500"
                    placeholder="Enter Card Number (Optional)"
                  />
                )}
              />
            </div>

            {/* type */}
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Type</label>
              <Controller
                name="type"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    select
                    fullWidth
                    size="small"
                    variant="outlined"
                    placeholder="Select Type"
                    sx={{
        width: '100%',                  // w-full                        // py-2 = 8px (1 = 8px)
        fontSize: '11px',              // text-xs
        borderRadius: 1,               // rounded-md (1 = 4px)
        '& .MuiOutlinedInput-root': {
          fontSize: '10px',
          padding: '1px 2px',         // ensure internal padding
          borderRadius: '6px',
          '& fieldset': {
            borderColor: '#10b981',    // border-gray-300
          },
          '&:hover fieldset': {
            borderColor: '#10b981',    // hover: focus:ring-green-500
          },
          '&.Mui-focused fieldset': {
            borderColor: '#10b981',    // focus:ring-green-500
            boxShadow: '0 0 0 1px #10b981',
          },
        },
      }}
                  >
                    <MenuItem sx={{fontSize: '10px',}} value=""><em>None</em></MenuItem>
                    <MenuItem sx={{fontSize: '10px',}} value="Virtual">Virtual</MenuItem>
                    <MenuItem sx={{fontSize: '10px',}} value="Physical">Physical</MenuItem>
                  </TextField>
                )}
              />
              {errors.type && <p className="text-xs text-red-500 mt-1">{errors.type.message}</p>}
            </div>

            {/* mobileNumber */}
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Mobile Number</label>
              <Controller
                name="mobileNumber"
                control={control}
                render={({ field }) => (
                  <input
                    type="text"
                    maxLength={10}
                    {...field}
                    className="w-full px-4 py-2 text-xs border rounded-md focus:outline-none focus:ring-1 focus:ring-green-500"
                    placeholder="Enter 10-digit mobile number"
                  />
                )}
              />
              {errors.mobileNumber && <p className="text-xs text-red-500 mt-1">{errors.mobileNumber.message}</p>}
            </div>

            {/* note */}
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Additional Notes</label>
              <Controller
                name="note"
                control={control}
                render={({ field }) => (
                  <textarea
                    {...field}
                    rows="3"
                    className="w-full px-4 text-xs py-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-green-500"
                    placeholder="Write any additional notes here..."
                  />
                )}
              />
              {errors.note && <p className="text-xs text-red-500 mt-1">{errors.note.message}</p>}
            </div>
          </div>
        </form>
      </ModalBody>

      <ModalFooter className="bg-white px-8 py-4 border-0 flex justify-end gap-3">
        <CustomButton type="button" color="warning" onClick={onClose}>
          Back to Overview
        </CustomButton>
        <CustomButton onClick={handleSubmit(onSubmit)} type="submit" color="success">
          Submit
        </CustomButton>
      </ModalFooter>
    </Modal>
  );
};

export default OcppAddModal;
