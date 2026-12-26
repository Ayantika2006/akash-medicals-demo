import type {
  LicenceDetails,
  PharmacistDetails,
  PharmacistProfile,
  PharmacyRegistration,
  ServiceItem,
  StoreInfo,
} from './types'

export const storeInfo: StoreInfo = {
  name: 'Akash Medicals',
  tagline: 'Thoughtful pharmacy care, close to home.',
  description:
    'A premium pharmacy demo concept for Betiahata, Gorakhpur — designed around clarity, trusted guidance and an easy way to browse everyday medicines.',
  phoneDisplay: '+91 79056 40340',
  phoneHref: 'tel:+917905640340',
  whatsappHref:
    'https://wa.me/917905640340?text=Hello%20Akash%20Medicals%2C%20I%20would%20like%20to%20know%20more%20about%20your%20pharmacy.',
  mapsHref:
    'https://www.google.com/maps/search/?api=1&query=Betiahata%2C+Shastri+Chowk+Road%2C+Gorakhpur',
  address: 'Betiahata, Shastri Chowk Road, Gorakhpur',
  area: 'Betiahata',
  city: 'Gorakhpur',
  state: 'Uttar Pradesh',
  demoHours: 'Demo hours: 9:00 AM – 9:00 PM (illustrative)',
  email: 'hello@akashmedicals.demo',
  establishedLabel: 'Neighbourhood pharmacy concept',
}

export const licenceDetails: LicenceDetails = {
  status: 'placeholder',
  summary:
    'The drug licence details below are sample placeholders for this frontend demo. They have not been verified against official records and must be replaced with actual, current Form 20 and Form 21 registration documents before publication.',
  fields: [
    {
      label: 'Firm Name',
      value: `${storeInfo.name} (demo name)`,
      note: 'Unverified placeholder — confirm the registered firm name.',
      placeholder: true,
    },
    {
      label: 'Form 20 Licence Number',
      value: 'Not verified — Form 20 placeholder',
      note: 'Unverified placeholder — insert the real Form 20 number.',
      placeholder: true,
    },
    {
      label: 'Form 21 Licence Number',
      value: 'Not verified — Form 21 placeholder',
      note: 'Unverified placeholder — insert the real Form 21 number.',
      placeholder: true,
    },
    {
      label: 'Form 20 Validity',
      value: 'Not verified — placeholder',
      note: 'Unverified placeholder — insert the actual issue and expiry dates.',
      placeholder: true,
    },
    {
      label: 'Form 21 Validity',
      value: 'Not verified — placeholder',
      note: 'Unverified placeholder — insert the actual issue and expiry dates.',
      placeholder: true,
    },
    {
      label: 'Licence Holder',
      value: 'Not verified — placeholder',
      note: 'Unverified placeholder — insert the registered licence holder.',
      placeholder: true,
    },
    {
      label: 'Licensed Premises',
      value: storeInfo.address,
      note: 'Address supplied for this demo; premises approval is unverified.',
      placeholder: true,
    },
  ],
}

export const pharmacistDetails: PharmacistDetails = {
  status: 'placeholder',
  summary:
    'Pharmacist identity and registration details are placeholders only. No real credentials are claimed or implied by this demo website.',
  fields: [
    {
      label: 'Pharmacist Name',
      value: 'Sample Registered Pharmacist (placeholder)',
      note: 'Unverified placeholder name.',
      placeholder: true,
    },
    {
      label: 'Registration Number',
      value: 'REG-XXXXXX (placeholder)',
      note: 'Unverified placeholder — replace with the real registration number.',
      placeholder: true,
    },
    {
      label: 'Qualification',
      value: 'B.Pharm / D.Pharm (placeholder)',
      note: 'Unverified placeholder — confirm the actual qualification.',
      placeholder: true,
    },
    {
      label: 'Council',
      value: 'State Pharmacy Council (placeholder)',
      note: 'Unverified placeholder — confirm the registering council.',
      placeholder: true,
    },
  ],
  responsibilities: [
    'Verifying prescriptions before dispensing',
    'Counselling on dosage, timing and storage',
    'Maintaining stock records and expiry checks',
    'Flagging interactions and referrals to a doctor',
  ],
}

export const pharmacists: PharmacistProfile[] = [
  {
    id: 'pharmacist-1',
    status: 'placeholder',
    name: 'Registered Pharmacist 1 — placeholder',
    registrationNumber: 'Not verified — placeholder',
    qualification: 'Not verified — placeholder',
    photoPlaceholder: true,
    note: 'Name, registration number and photograph are unverified placeholders.',
  },
  {
    id: 'pharmacist-2',
    status: 'placeholder',
    name: 'Registered Pharmacist 2 — placeholder',
    registrationNumber: 'Not verified — placeholder',
    qualification: 'Not verified — placeholder',
    photoPlaceholder: true,
    note: 'Name, registration number and photograph are unverified placeholders.',
  },
]

export const defaultRegistration: PharmacyRegistration = {
  firmName: `${storeInfo.name} (demo name)`,
  form20Number: 'Not verified — Form 20 placeholder',
  form21Number: 'Not verified — Form 21 placeholder',
  form20Validity: 'Not verified — placeholder',
  form21Validity: 'Not verified — placeholder',
  licenceHolder: 'Not verified — placeholder',
  licensedPremises: storeInfo.address,
  pharmacists,
}

export const services: ServiceItem[] = [
  {
    title: 'Prescription Dispensing',
    description: 'Careful verification and clear labelling for every prescription, with guidance on how to take it.',
  },
  {
    title: 'Everyday Essentials',
    description: 'Pain relief, digestion, vitamins and first-aid staples organised for quick, calm browsing.',
  },
  {
    title: 'Medicine Information',
    description: 'Plain-language answers about compositions, pack sizes and storage — never a substitute for medical advice.',
  },
  {
    title: 'Stock Transparency',
    description: 'An illustrative stock catalogue so visitors can see what a modern pharmacy experience could look like.',
  },
]

export const highlights = [
  { value: '6', label: 'Sample categories' },
  { value: '24', label: 'Catalogued demo items' },
  { value: '100%', label: 'Frontend-only demo' },
]
