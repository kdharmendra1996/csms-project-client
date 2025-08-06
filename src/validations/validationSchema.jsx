import * as yup from 'yup';
import { validateEmail, validatePassword, validatePhoneNumber } from './validators';

export const orgnizationSchema = yup.object().shape({
  orgUniqueShortName: yup.string().max(20, "Max 20 characters").required("Unique Short Name is required"),
  orgShortCode: yup.string().max(15, "Max 15 characters").required("Short Code is required"),
  orgName: yup.string().max(100, "Max 100 characters").required("Organisation Name is required"),
  orgType: yup.string().required("Organisation Type is required"),
  status: yup.string().required("Status is required"),
  //serviceCharge: yup.number().typeError("Must be a number").required("Service charge is required"),

  email: yup.string()
    .max(100, "Max 100 characters")
    .email("Invalid email")
    .when("contactPerson", {
      is: (val) => !!val,
      then: (schema) => schema.required("Email is required when Contact Person is present"),
      otherwise: (schema) => schema,
    }),

  phoneNumber: yup.string()
    .max(15, "Max 15 characters")
    .when("contactPerson", {
      is: (val) => !!val,
      then: (schema) => schema.required("Phone number is required"),
      otherwise: (schema) => schema,
    }),

  addressLine1: yup.string().max(70).when("$isAddressAccordionOpen", {
    is: true,
    then: (schema) => schema.required("Address Line 1 is required"),
    otherwise: (schema) => schema,
  }),
  addressLine2: yup.string().max(50),
  landmark: yup.string().max(40),
  city: yup.string().max(29).when("$isAddressAccordionOpen", {
    is: true,
    then: (schema) => schema.required("City is required"),
    otherwise: (schema) => schema,
  }),
  state: yup.string().max(29).when("$isAddressAccordionOpen", {
    is: true,
    then: (schema) => schema.required("State is required"),
    otherwise: (schema) => schema,
  }),
  pinCode: yup.string().max(10).when("$isAddressAccordionOpen", {
    is: true,
    then: (schema) => schema.required("Pin Code is required"),
    otherwise: (schema) => schema,
  }),
  country: yup.string().max(30).when("$isAddressAccordionOpen", {
    is: true,
    then: (schema) => schema.required("Country is required"),
    otherwise: (schema) => schema,
  }),
  what3Words: yup.string().max(100),

  agreementDate: yup.date().nullable(),
  contactPerson: yup.string().max(50),
  uniqueNumber: yup.string().max(20),
  gstNumber: yup.string().max(15),
  destination: yup.string().max(50),
});

export const locationSchema = yup.object().shape({
  organisation: yup.string().required("Organisation is required"),
  locationName: yup.string().max(60, "Max 60 characters").required("Location Name is required"),
  locUniqueShortName: yup.string().max(20, "Max 20 characters").required("Short Name is required"),
  shortCode: yup.string().max(10, "Max 10 characters").required("Short Code is required"),
  type: yup.string().required("Type is required"),

  locationTags: yup.string().max(40),
  status: yup.string().max(20),
  // amenities: yup.string().max(50),
  chargeType: yup.string().max(20),

  // Contract Info
  orgPercentage: yup.number().typeError("Org Percentage must be a number").min(0).max(100).nullable(),
  lcpPercentage: yup.number().typeError("LCP Percentage must be a number").min(0).max(100).nullable(),

  // Contact Info
  personName: yup.string().max(50),
  phoneNumber: yup.string().max(15, "Phone number too long"),
  email: yup.string().email("Invalid email format").max(50).nullable(),
  destination: yup.string().max(50),

  // Address Info
  addressLine1: yup.string().max(60),
  addressLine2: yup.string().max(60),
  landmark: yup.string().max(50),
  city: yup.string().max(80, "City name too long"),
  state: yup.string().max(80, "State name too long"),
  country: yup.string().max(80, "Country name too long"),
  pinCode: yup.string().max(10),
  what3Words: yup.string().max(30),

  // Geo Info
  latitude: yup.number().typeError("Latitude must be a number").min(-90).max(90).nullable(),
  longitude: yup.number().typeError("Longitude must be a number").min(-180).max(180).nullable(),
});


export const operatorSchema = yup.object().shape({
  organization: yup.string().required("Organization is required"),
  role: yup.string().required("Role is required"),

  firstName: yup
    .string()
    .max(30, "First name too long")
    .required("First Name is required"),

  lastName: yup
    .string()
    .max(30, "Last name too long")
    .required("Last Name is required"),

  email: yup
    .string()
    .max(50, "Email too long")
    .required("Email is required")
    .test("is-valid", "Invalid email", (val) => validateEmail(val)),

  phoneNumber: yup
    .string()
    .max(15, "Phone number too long")
    .required("Phone number is required")
    .test("is-valid", "Invalid phone number", (val) => validatePhoneNumber(val)),

  password: yup
    .string()
    .when("$setPassword", {
      is: true,
      then: () =>
        yup
          .string()
          .required("Password is required")
          .test(
            "is-valid",
            "Password must be at least 6 characters",
            (val) => validatePassword(val)
          ),
      otherwise: () => yup.string().notRequired(),
    }),
});



export const chargerSchema = yup.object().shape({
  chargeBoxId: yup
    .string()
    .required('Charger ID is required')
    .matches(/^[a-z0-9-]+$/, 'Must be lowercase alphanumeric with hyphens'),
    
  chargePoint: yup
    .string()
    .required('Charge Point Name is required')
    .max(100, 'Name must be less than 100 characters'),
    
  chargeSerialNumber: yup
    .string()
    .required('Charge Serial Number is required')
    .max(50, 'Serial number must be less than 50 characters'),
    
  controller: yup
    .string()
    .required('Controller is required')
    .max(50, 'Controller name must be less than 50 characters'),
    
  controllerSerialNumber: yup
    .string()
    .required('Controller Serial Number is required')
    .max(50, 'Serial number must be less than 50 characters'),
    
  firmwareVersion: yup
    .string()
    .required('Firmware Version is required')
    .matches(/^[0-9.]+$/, 'Version must contain numbers and dots only'),
    
  siteSurveyNumber: yup
    .string()
    .required('Site Survey Number is required')
    .max(50, 'Survey number must be less than 50 characters'),
    
  siteSurveyDate: yup
    .date()
    .required('Site Survey Date is required')
    .max(new Date(), 'Date cannot be in the future'),
    
  warrantyStartDate: yup
    .date()
    .required('Warranty Start Date is required')
    .max(new Date(), 'Date cannot be in the future'),
    
  activationDate: yup
    .date()
    .required('Activation Date is required')
    .min(yup.ref('warrantyStartDate'), 'Activation date cannot be before warranty start'),
    
  warrantyPeriod: yup
    .number()
    .typeError('Warranty Period must be a number')
    .positive('Warranty period must be positive')
    .integer('Warranty period must be whole months')
    .required('Warranty Period is required')
    .max(120, 'Warranty cannot exceed 10 years (120 months)'),
});

export const chargerAddressFormSchema = yup.object().shape({
  orgId: yup
    .string()
    .required('Organization is required'),
    
  locationId: yup
    .string()
    .required('Location is required'),
    
  chargePoint: yup
    .string()
    .required('Charge Point is required')
    .max(100, 'Name must be less than 100 characters'),
    
  latitude: yup
    .number()
    .typeError('Valid latitude is required')
    .min(-90, 'Latitude must be between -90 and 90')
    .max(90, 'Latitude must be between -90 and 90')
    .required('Latitude is required'),
    
  longitude: yup
    .number()
    .typeError('Valid longitude is required')
    .min(-180, 'Longitude must be between -180 and 180')
    .max(180, 'Longitude must be between -180 and 180')
    .required('Longitude is required'),
    
  addressLine1: yup
    .string()
    .required('Address line 1 is required')
    .max(100, 'Address must be less than 100 characters'),
    
  addressLine2: yup
    .string()
    .max(100, 'Address must be less than 100 characters'),
    
  city: yup
    .string()
    .required('City is required')
    .max(50, 'City name must be less than 50 characters'),
    
  state: yup
    .string()
    .required('State is required')
    .max(50, 'State name must be less than 50 characters'),
    
  country: yup
    .string()
    .required('Country is required')
    .max(50, 'Country name must be less than 50 characters'),
    
  pinCode: yup
    .string()
    .matches(/^[0-9]{6}$/, 'PIN code must be 6 digits')
    .required('PIN code is required'),
});

export const connectionSchema = yup.object().shape({
  simCardType: yup
    .string()
    .oneOf(['2G', '3G', '4G', '5G', 'NB-IoT', 'eSIM'], 'Invalid SIM Card Type')
    .required('SIM Card Type is required'),

  mobileNumber: yup
    .string()
    .matches(/^[6-9]\d{9,14}$/, 'Mobile number must start with 6-9 and be 10 to 15 digits')
    .required('Mobile number is required'),

  simCardNumber: yup
    .string()
    .matches(/^[0-9]{13,20}$/, 'SIM Card Number must be 13 to 30 digits')
    .required('SIM Card Number is required'),

  simCardProvider: yup
    .string()
    .trim()
    .min(2, 'Provider name must be at least 2 characters')
    .max(50, 'Provider name must be less than 60 characters')
    .required('SIM Card Provider is required'),

  simCardPayee: yup
    .string()
    .trim()
    .min(2, 'Payee name must be at least 2 characters')
    .max(50, 'Payee name must be less than 50 characters')
    .required('SIM Card Payee is required'),

  simCardOwner: yup
    .string()
    .trim()
    .min(2, 'Owner name must be at least 2 characters')
    .max(50, 'Owner name must be less than 60 characters')
    .required('SIM Card Owner is required'),
});

// Combined schema for the entire charger form
export const chargerFormSchema = yup.object().shape({
  ...chargerSchema.fields,
  ...chargerAddressFormSchema.fields,
  ...connectionSchema.fields,
  // Additional fields not covered by the individual schemas
  registrationStatus: yup
    .string()
    .oneOf(['Active', 'Inactive', 'Pending', 'Replaced', 'Suspend', 'Blocked', 'Expired', 'Recieved'])
    .required('Registration status is required'),
  businessModel: yup
    .string()
    .oneOf(['Public', 'Private', 'Opex', 'Capex'])
    .required('Business model is required'),
  securityProfile: yup
    .string()
    .oneOf(['None', 'Profile-1', 'Profile-2'])
    .required('Security profile is required'),
  status: yup
    .string()
    .oneOf(['Online', 'Offline', 'Maintenance'])
    .required('Status is required'),
  commissionMode: yup
    .boolean()
    .required('Commission mode is required'),
});

export const chargeModalSchema = yup.object().shape({
  brandName: yup.string().required("Brand Name is required"),

  name: yup
    .string()
    .required("Name is required")
    .min(3, "Name must be at least 3 characters"),

  connectorCount: yup
    .number()
    .typeError("Connector Count must be a number")
    .required("Connector Count is required")
    .min(1, "At least 1 connector required")
    .max(10, "Max 10 connectors allowed"),

  connectorType: yup
    .string()
    .oneOf(["CCS2", "Type2", "GBT-1", "BharatAC"], "Invalid connector type")
    .required("Connector Type is required"),

  powerKW: yup
    .number()
    .typeError("Power must be a number")
    .required("Power is required")
    .positive("Power must be greater than 0")
    .max(500, "Power must be less than 500 kW"),

  series: yup
    .string()
    .required("Series is required")
    .matches(/^(AC|DC)$/i, "Series must be AC or DC"),

suitableEVs: yup.array().of(yup.string()).min(1, "Select at least one EV").required(),

  inputSupply: yup
    .string()
    .required("Input Supply is required")
    .min(3)
    .max(100),

  chargeRating: yup
    .string()
    .required("Charge Rating is required"),

  ipRating: yup
    .string()
    .required("IP Rating is required")
    .matches(/^IP\d{2}$/, "IP Rating must be like IP54, IP67"),

  connectivity: yup
    .string()
    .required("Connectivity is required"),

  cableLength: yup
    .string()
    .required("Cable Length is required")
    .matches(/^\d+(\.\d+)?\s?(m|meters)?$/i, "Enter length in meters (e.g., 3.5 m)"),

  authorization: yup
    .string()
    .required("Authorization is required"),

  protection: yup
    .string()
    .required("Protection is required"),

  sockets: yup
    .number()
    .typeError("Sockets must be a number")
    .required("Sockets is required")
    .min(0)
    .max(10),

  guns: yup
    .number()
    .typeError("Guns must be a number")
    .required("Guns is required")
    .min(0)
    .max(10),

  additionalInfo: yup
    .string()
    .max(500, "Additional info must be under 500 characters"),

  vendorId: yup
    .string()
    .required("Valid Brand Name is required"),
});




export const tariffSchema = yup.object().shape({
  orgId: yup.string().required('Organisation is required'),
  rateCard: yup.string().required('Rate Card is required'),
  rateUnit: yup.string().required('Rate Unit is required'),
  connectionFee: yup
    .number()
    .typeError('Connection Fee must be a number')
    .min(0, 'Must be greater than or equal to 0'),
  minimumBalance: yup
    .number()
    .typeError('Minimum Balance must be a number')
    .min(0, 'Must be greater than or equal to 0'),
  consumerNumber: yup
    .string()
    .required('Consumer Number is required')
    .matches(/^[0-9]+$/, 'Consumer Number must be numeric'),
  taxRate: yup
    .number()
    .typeError('Tax Rate must be a number')
    .required('Tax Rate is required')
    .min(0, 'Tax Rate cannot be negative')
    .max(100, 'Tax Rate must be less than or equal to 100'),
});
