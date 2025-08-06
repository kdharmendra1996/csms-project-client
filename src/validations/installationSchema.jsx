import * as Yup from 'yup';

export const installationSchema = Yup.object().shape({
  ipName: Yup.string().required('IP Name is required'),
  ipContact: Yup.string().required('IP Contact Number is required'),
  ipEmail: Yup.string().email('Invalid email').required('IP Email is required'),
  gstNumber: Yup.string().required('GST Number is required'),
  installationDate: Yup.date().required('Installation Date is required'),
  orgType: Yup.string().oneOf(['Yes', 'No'], 'Type must be Yes or No').required(),

  mcb: Yup.string().required('MCB is required'),
  cableType: Yup.string().required('Cable Type is required'),
  cableLength: Yup.string().required('Cable Length is required'),
  cableMake: Yup.string().required('Cable Make is required'),
  inputCableSpecs: Yup.string().required('Input meter cable specifications is required'),
  submeter: Yup.string().oneOf(['Yes', 'No'], 'Submeter must be Yes or No').required(),

  basement: Yup.number()
    .required('Basement is required')
    .min(-10, 'Minimum is -10')
    .max(100, 'Maximum is 100'),
  pole: Yup.string().required('Pole is required'),
  civilWork: Yup.string().oneOf(['Yes', 'No'], 'Civil Work must be Yes or No').required(),
  conpy: Yup.string().oneOf(['Yes', 'No'], 'Conpy must be Yes or No').required(),
});


