export type StockStatus = 'in-stock' | 'low-stock' | 'out-of-stock'

export type MedicineCategory =
  | 'Pain & Fever'
  | 'Antibiotics'
  | 'Digestive Care'
  | 'Vitamins & Supplements'
  | 'Diabetes Care'
  | 'First Aid'

export type MedicineForm =
  | 'Tablet'
  | 'Capsule'
  | 'Gel'
  | 'Sachet'
  | 'Solution'
  | 'Dressing'
  | 'Gauze'

export interface Medicine {
  id: string
  name: string
  composition: string
  manufacturer: string
  category: MedicineCategory
  form: MedicineForm
  packSize: string
  priceInr: number
  stockUnits: number
  status: StockStatus
  requiresPrescription: boolean
  shelfLocation: string
}

export interface PlaceholderField {
  label: string
  value: string
  note: string
  placeholder: boolean
}

export interface PharmacistProfile {
  id: string
  status: 'placeholder'
  name: string
  registrationNumber: string
  qualification: string
  photoPlaceholder: true
  note: string
}

export interface LicenceDetails {
  status: 'placeholder'
  summary: string
  fields: PlaceholderField[]
}

export interface PharmacistDetails {
  status: 'placeholder'
  summary: string
  fields: PlaceholderField[]
  responsibilities: string[]
}

export interface StoreInfo {
  name: string
  tagline: string
  description: string
  phoneDisplay: string
  phoneHref: string
  whatsappHref: string
  mapsHref: string
  address: string
  area: string
  city: string
  state: string
  demoHours: string
  email: string
  establishedLabel: string
}

export interface ServiceItem {
  title: string
  description: string
}

export interface PharmacyRegistration {
  firmName: string
  form20Number: string
  form21Number: string
  form20Validity: string
  form21Validity: string
  licenceHolder: string
  licensedPremises: string
  pharmacists: PharmacistProfile[]
}

export type UploadSource = 'manual' | 'csv' | 'xlsx' | 'reset'

export interface UploadRecord {
  id: string
  date: string
  ownerName: string
  rows: number
  source: UploadSource
}

export interface OwnerState {
  ownerName: string
  medicines: Medicine[]
  registration: PharmacyRegistration
  uploadHistory: UploadRecord[]
  lastStockUpdate: string | null
  qrUrl: string
}
