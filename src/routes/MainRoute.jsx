import React, { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";
import DashboardLayout from "../layouts/DashboardLayout";
import NotFound from "../pages/NotFound";
import LoadingScreen from "../layouts/LoadingScreen";
import OcppTageView from "../csms/pages/OcppTageView";
import UpdateMemberSection from "../csms/UpdateMemberSection";
import UpdateOcppTag from "../csms/pages/UpdateOcppTage";

// Pages
const Dashboard = lazy(() => import("../pages/dashboard/Dashboard"));
const Analytics = lazy(() => import("../pages/dashboard/Analytics"));
const Organization = lazy(() => import("../pages/organisations/Organization"));
const OrganizationInfo = lazy(() => import("../pages/organisations/OrganizationInfo"));
const Location = lazy(() => import("../pages/locations/Location"));
const Operators = lazy(() => import("../layouts/admin/Operators/Operators"));
const Reviews = lazy(() => import("../pages/Reviews"));
const ChargeInfo = lazy(() => import("../pages/charger/ChargeInfo"));
const Charging = lazy(() => import("../pages/charger/Charging"));
const ChargeSession = lazy(() => import("../pages/charger/ChargeSession"));
const TransactionList = lazy(() => import("../tables/TransectionList"));
const UserList = lazy(() => import("../tables/UserList"));
const CreateLocation = lazy(() => import("../layouts/admin/CreateLocation"));
const CreateOrganisation = lazy(() => import("../layouts/admin/CreateOrganisation"));
const CreateOperators = lazy(() => import("../layouts/admin/Operators/createOperators"));
const CreateOperatorBySuperAdmin = lazy(() => import("../layouts/admin/CreateAdmin"));
const UpdateOperaterOrg = lazy(() => import("../layouts/admin/Operators/UpdateOperaterOrg"));
const TariffComponent = lazy(() => import("../pages/tariff/tariffComponent"));
const CreateChargeStation = lazy(() => import("../layouts/admin/charger/CreateChargeStation"));
const ConnectorType = lazy(() => import("../pages/connector/ConnectorType"));
const ChargeStationModel = lazy(() => import("../pages/charger/ChargeStationModel"));
const Profile = lazy(() => import("../layouts/admin/Operators/Profile"));
const CreateTariff = lazy(() => import("../layouts/admin/tariff/CreateTariff"));
const UpdatedTarrif = lazy(() => import("../pages/tariff/UpdatedTarrif"));
const ReviewsPage = lazy(() => import("../pages/Review/Reviews"));
const Member = lazy(() => import("../pages/Member"));
const Transactions = lazy(() => import("../pages/Transactions"));
const LocationInfo = lazy(() => import("../pages/locations/LocationInfo"));


export default function MainRoutes() {
  return (

<Suspense fallback={<LoadingScreen />}>

      <Routes>
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<DashboardLayout><Dashboard /></DashboardLayout>} />
          <Route path="/dashboard/analyst" element={<DashboardLayout><Analytics /></DashboardLayout>} />
          <Route path="/dashboard/charging" element={<DashboardLayout><Charging /></DashboardLayout>} />
          <Route path="/dashboard/charging/:id/loc/:locId" element={<DashboardLayout><ChargeInfo /></DashboardLayout>} />
          <Route path="/dashboard/super/admin/add-charge-station" element={<DashboardLayout><CreateChargeStation /></DashboardLayout>} />
          <Route path="/dashboard/charge-session" element={<DashboardLayout><ChargeSession /></DashboardLayout>} />
          <Route path="/dashboard/transactions" element={<DashboardLayout><Transactions /></DashboardLayout>} />
          
          <Route path="/dashboard/users" element={<DashboardLayout><UserList /></DashboardLayout>} />
          <Route path="/dashboard/profile/me" element={<DashboardLayout><Profile /></DashboardLayout>} />
          <Route path="/dashboard/organisation" element={<DashboardLayout><Organization /></DashboardLayout>} />
          <Route path="/dashboard/tarrif" element={<DashboardLayout><TariffComponent /></DashboardLayout>} />
          <Route path="/dashboard/tariff/add-tariff" element={<DashboardLayout><CreateTariff /></DashboardLayout>} />
          <Route path="/dashboard/tariff/edit/:id" element={<DashboardLayout><UpdatedTarrif /></DashboardLayout>} />
          <Route path="/dashboard/connector-type" element={<DashboardLayout><ConnectorType/></DashboardLayout>} />
          <Route path="/dashboard/organisations/:id/:name" element={<DashboardLayout><OrganizationInfo /></DashboardLayout>} />
           <Route path="/dashboard/:id" element={<DashboardLayout><OrganizationInfo /></DashboardLayout>} />
          <Route path="/dashboard/admin/organisation/new-organisation" element={<DashboardLayout><CreateOrganisation /></DashboardLayout>} />
          <Route path="/dashboard/charge-stations" element={<DashboardLayout><Charging /></DashboardLayout>} />
          <Route path="/dashboard/charge-station/model" element={<DashboardLayout><ChargeStationModel /></DashboardLayout>} />
          <Route path="/dashboard/location" element={<DashboardLayout><Location /></DashboardLayout>} />
          <Route path="/dashboard/locations/:id/:name" element={<DashboardLayout><LocationInfo /></DashboardLayout>} />
          <Route path="/dashboard/admin/new-location" element={<DashboardLayout><CreateLocation /></DashboardLayout>} />
          <Route path="/dashboard/operators" element={<DashboardLayout><Operators /></DashboardLayout>} />
          <Route path="/dashboard/super-admin/add/operators" element={<DashboardLayout><CreateOperatorBySuperAdmin /></DashboardLayout>} />
          <Route path="/dashboard/admin/new-operators" element={<DashboardLayout><CreateOperators /></DashboardLayout>} />
          <Route path="/dashboard/update/update-operators/:id/:name" element={<DashboardLayout><UpdateOperaterOrg /></DashboardLayout>} />
          <Route path="/reviews" element={<DashboardLayout><Reviews /></DashboardLayout>} />
          <Route path="/transection/list" element={<DashboardLayout><TransactionList /></DashboardLayout>} />
          <Route path="/reviews/list" element={<DashboardLayout><ReviewsPage /></DashboardLayout>} />



          {/* CSMS ROUTE HERE */}

           <Route path="/dashboard/ocpp-tage" element={<DashboardLayout><OcppTageView /></DashboardLayout>} />
            <Route path="/dashboard/ocpp-tage/ocpp/:id" element={<DashboardLayout><UpdateOcppTag /></DashboardLayout>} />
           <Route path="/dashboard/members" element={<DashboardLayout><Member /></DashboardLayout>} />
           <Route path="/dashboard/members/users/:id" element={<DashboardLayout><UpdateMemberSection/></DashboardLayout>} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
}

