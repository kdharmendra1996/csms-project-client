import React from 'react';
import { Modal, ModalBody, ModalFooter, ModalHeader } from "flowbite-react";
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { toast } from 'react-toastify';
import { useDispatch } from 'react-redux';
import 'animate.css';

import { FloatingCSelect } from '../components/inputs/MUI/FloatingSelect';
import FloatInput from '../components/inputs/MUI/FloatInput';
import CustomButton from '../components/CustomButton';
import { remoteStartTransaction, remoteStopTransaction } from '../hooks/csms/thunk/RemoteActionThunk';

// Options
const remOptions = [
  "ChangeAvailability",
  "RemoteStartTransaction",
  "RemoteStopTransaction",
  "UnlockConnector"
];

const availabilityOptions = [
  { label: "Operative", value: "Operative" },
  { label: "Inoperative", value: "Inoperative" }
];

const transactionOptions = [
  { label: "Transaction ID 123", value: 123 }
];

// Schema
const schema = yup.object().shape({
  remoteAction: yup.string().required("Remote Action is required"),

  connectorId: yup
    .number()
    .transform((value, originalValue) => originalValue === '' ? undefined : Number(originalValue))
    .when('remoteAction', {
      is: val => ["ChangeAvailability", "RemoteStartTransaction", "UnlockConnector"].includes(val),
      then: () => yup.number().required("Connector ID is required")
    }),

  availabilityStatus: yup.string().when('remoteAction', {
    is: "ChangeAvailability",
    then: () => yup.string().required("Availability Status is required")
  }),

  idTag: yup.string().when('remoteAction', {
    is: "RemoteStartTransaction",
    then: () => yup.string().required("IdTag is required")
  }),

  transactionId: yup
    .number()
    .transform((value, originalValue) => originalValue === '' ? undefined : Number(originalValue))
    .when('remoteAction', {
      is: "RemoteStopTransaction",
      then: () => yup.number().required("Transaction ID is required")
    }),
});

const RemoteActionModal = ({ isOpen, onClose, connector, chargeBoxId }) => {
  const dispatch = useDispatch();

  const connectorOptions = [
    {
      label: `Connector ${connector?.connectorId || ''}`,
      value: connector?.connectorId
    },
  ];

  const {
    control,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      remoteAction: '',
      connectorId: connector?.connectorId || '',
      availabilityStatus: '',
      idTag: '',
      transactionId: ''
    }
  });

  const remoteAction = watch("remoteAction");

  const onSubmit = (data) => {
  const chargePointSelectList = [
  { ocppProtocol: "V_16_JSON", chargeBoxId: chargeBoxId, endpointAddress: "-" },
];

    if (data.remoteAction === "RemoteStartTransaction") {
      dispatch(remoteStartTransaction({
        connectorId: data.connectorId,
        idTag: data.idTag,
        chargePointSelectList
      }))
        .unwrap()
        .then(() => {
          toast.success("Remote start successful");
          reset();
          onClose();
        })
        .catch(err => toast.error(err?.message || "Remote start failed"));
    }

    if (data.remoteAction === "RemoteStopTransaction") {
      dispatch(remoteStopTransaction({
        transactionId: data.transactionId,
        chargePointSelectList
      }))
        .unwrap()
        .then(() => {
          toast.success("Remote stop successful");
          reset();
          onClose();
        })
        .catch(err => toast.error(err?.message || "Remote stop failed"));
    }

    if (data.remoteAction === "ChangeAvailability") {
      toast.info("ChangeAvailability action submitted.");
      reset();
      onClose();
    }

    if (data.remoteAction === "UnlockConnector") {
      toast.info("UnlockConnector action submitted.");
      reset();
      onClose();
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
        <h2 className="text-xl font-semibold text-green-600">Remote Action</h2>
        <p className="text-sm font-light text-gray-500">Choose Remote Action and provide inputs</p>
      </ModalHeader>

      <ModalBody className="bg-white p-8 md:p-10">
        <div className="grid md:grid-cols-2 gap-3">
          <div className="p-6 flex flex-col justify-center items-start">
            <p className="text-sm text-gray-600">
              ChargePoint ID: <span className="font-medium text-black">{chargeBoxId}</span>
            </p>
          </div>

          <div className="p-6 flex flex-col gap-9 transition-all duration-300">
            {/* Remote Action Select */}
            <Controller
              name="remoteAction"
              control={control}
              render={({ field, fieldState }) => (
                <FloatingCSelect
                  label="Remote Action"
                  options={remOptions.map(v => ({ label: v, value: v }))}
                  error={!!fieldState.error}
                  errorMessage={fieldState.error?.message}
                  {...field}
                />
              )}
            />

            {/* Conditional Fields */}
            {["ChangeAvailability", "RemoteStartTransaction", "UnlockConnector"].includes(remoteAction) && (
              <Controller
                name="connectorId"
                control={control}
                render={({ field, fieldState }) => (
                  <FloatingCSelect
                    label="Connector ID"
                    options={connectorOptions}
                    error={!!fieldState.error}
                    errorMessage={fieldState.error?.message}
                    {...field}
                  />
                )}
              />
            )}

            {remoteAction === "ChangeAvailability" && (
              <Controller
                name="availabilityStatus"
                control={control}
                render={({ field, fieldState }) => (
                  <FloatingCSelect
                    label="Availability Status"
                    options={availabilityOptions}
                    error={!!fieldState.error}
                    errorMessage={fieldState.error?.message}
                    {...field}
                  />
                )}
              />
            )}

            {remoteAction === "RemoteStartTransaction" && (
              <Controller
                name="idTag"
                control={control}
                render={({ field, fieldState }) => (
                  <FloatInput
                    label="IdTag"
                    id="idTag"
                    type="text"
                    error={!!fieldState.error}
                    errorMessage={fieldState.error?.message}
                    {...field}
                  />
                )}
              />
            )}

            {remoteAction === "RemoteStopTransaction" && (
              <Controller
                name="transactionId"
                control={control}
                render={({ field, fieldState }) => (
                  <FloatingCSelect
                    label="Transaction ID"
                    options={transactionOptions}
                    error={!!fieldState.error}
                    errorMessage={fieldState.error?.message}
                    {...field}
                  />
                )}
              />
            )}
          </div>
        </div>
      </ModalBody>

      <ModalFooter className="bg-white px-8 py-4 border-0 flex justify-end gap-4">
        <CustomButton type="button" color="warning" onClick={onClose}>
          Cancel
        </CustomButton>
        <CustomButton onClick={handleSubmit(onSubmit)} type="submit" color="success">
          Submit
        </CustomButton>
      </ModalFooter>
    </Modal>
  );
};

export default RemoteActionModal;
