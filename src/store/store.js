import { configureStore } from '@reduxjs/toolkit';
import organizationReducer from '../hooks/slices/organizationSlice';
import locationReducer from '../hooks/slices/locationSlice';
import currentUserReducer from "../hooks/slices/currentUserSlice";
import userReducer from '../hooks/sliceUsers';
import chargeStationModelReducer from '../hooks/chargeStationModelSlice';
import chargeBundleSlice from "../hooks/slices/chargeBundleSlice";
import chargerReducer from '../hooks/slices/chargerSlices';
import connectionReducer from '../hooks/slices/connectionSlice';
import tariffReducer from '../hooks/slices/tariffSlice';



import membersReducer from "../hooks/csms/slices/memberSlice";
import ocppTagIdReducer from '../hooks/csms/slices/ocppTagSlice';
import connectorStatusReducer  from "../hooks/csms/slices/ConnectorStatusSlice"

import logReducer from '../hooks/csms/slices/logSlice';
const store = configureStore({
  reducer: {
    organization: organizationReducer,
    location: locationReducer,
    user: currentUserReducer,
    users: userReducer,
    chargers: chargerReducer,
    connection: connectionReducer,
    chargeStationModel: chargeStationModelReducer,
    stations: chargeBundleSlice,
    tariff: tariffReducer,
    ocppLogs: logReducer,
    members:membersReducer,
    ocppTagId: ocppTagIdReducer,
   connectorStatus: connectorStatusReducer,
  },
  devTools: process.env.NODE_ENV !== 'production', // ✅ Correct
});


export default store;
