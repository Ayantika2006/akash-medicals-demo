import { createContext, useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { medicines as seedMedicines } from '../data/medicines'
import { defaultRegistration } from '../data/store'
import type {
  Medicine,
  OwnerState,
  PharmacyRegistration,
  UploadRecord,
  UploadSource,
} from '../data/types'

const STORAGE_KEY = 'akash-medicals-demo-v1'

export function todayISODate(): string {
  const now = new Date()
  return new Date(now.getTime() - now.getTimezoneOffset() * 60_000)
    .toISOString()
    .slice(0, 10)
}

export function formatStoredDate(iso: string): string {
  const parsed = new Date(`${iso}T00:00:00`)
  if (Number.isNaN(parsed.getTime())) return iso
  return parsed.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export function daysSince(iso: string | null): number | null {
  if (!iso) return null
  const parsed = new Date(`${iso}T00:00:00`)
  if (Number.isNaN(parsed.getTime())) return null
  return Math.floor((Date.now() - parsed.getTime()) / 86_400_000)
}

function createSeedState(): OwnerState {
  return {
    ownerName: 'Demo Owner',
    medicines: seedMedicines.map((item) => ({ ...item })),
    registration: {
      ...defaultRegistration,
      pharmacists: defaultRegistration.pharmacists.map((item) => ({ ...item })),
    },
    uploadHistory: [],
    lastStockUpdate: null,
    qrUrl: '',
  }
}

function loadState(): OwnerState {
  const fallback = createSeedState()
  if (typeof window === 'undefined') return fallback
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return fallback
    const parsed = JSON.parse(raw) as Partial<OwnerState>
    return {
      ownerName: typeof parsed.ownerName === 'string' ? parsed.ownerName : fallback.ownerName,
      medicines: Array.isArray(parsed.medicines) ? parsed.medicines : fallback.medicines,
      registration:
        parsed.registration && Array.isArray(parsed.registration.pharmacists)
          ? parsed.registration
          : fallback.registration,
      uploadHistory: Array.isArray(parsed.uploadHistory) ? parsed.uploadHistory : [],
      lastStockUpdate: typeof parsed.lastStockUpdate === 'string' ? parsed.lastStockUpdate : null,
      qrUrl: typeof parsed.qrUrl === 'string' ? parsed.qrUrl : '',
    }
  } catch {
    return fallback
  }
}

function makeId(prefix: string): string {
  const random =
    typeof crypto !== 'undefined' && 'randomUUID' in crypto
      ? crypto.randomUUID().slice(0, 8).toUpperCase()
      : Math.random().toString(36).slice(2, 10).toUpperCase()
  return `${prefix}-${random}`
}

function makeHistoryRecord(
  ownerName: string,
  rows: number,
  source: UploadSource,
): UploadRecord {
  return {
    id: makeId('UP'),
    date: todayISODate(),
    ownerName: ownerName.trim() || 'Demo Owner',
    rows,
    source,
  }
}

interface OwnerStore {
  state: OwnerState
  setOwnerName: (name: string) => void
  setQrUrl: (url: string) => void
  saveMedicine: (medicine: Medicine, isNew: boolean) => void
  deleteMedicine: (id: string) => void
  importMedicines: (rows: Medicine[], source: 'csv' | 'xlsx') => void
  saveRegistration: (registration: PharmacyRegistration) => void
  resetDemoData: () => void
}

const OwnerContext = createContext<OwnerStore | null>(null)

export function OwnerProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<OwnerState>(loadState)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      window.localStorage.removeItem(STORAGE_KEY)
    }
  }, [state])

  const setOwnerName = (name: string) =>
    setState((prev) => ({ ...prev, ownerName: name }))

  const setQrUrl = (url: string) =>
    setState((prev) => ({ ...prev, qrUrl: url }))

  const saveMedicine = (medicine: Medicine, isNew: boolean) =>
    setState((prev) => ({
      ...prev,
      medicines: isNew
        ? [{ ...medicine, id: makeId('AM') }, ...prev.medicines]
        : prev.medicines.map((item) =>
            item.id === medicine.id ? { ...medicine } : item,
          ),
      lastStockUpdate: todayISODate(),
      uploadHistory: [
        makeHistoryRecord(prev.ownerName, 1, 'manual'),
        ...prev.uploadHistory,
      ],
    }))

  const deleteMedicine = (id: string) =>
    setState((prev) => ({
      ...prev,
      medicines: prev.medicines.filter((item) => item.id !== id),
      lastStockUpdate: todayISODate(),
      uploadHistory: [
        makeHistoryRecord(prev.ownerName, 1, 'manual'),
        ...prev.uploadHistory,
      ],
    }))

  const importMedicines = (rows: Medicine[], source: 'csv' | 'xlsx') =>
    setState((prev) => ({
      ...prev,
      medicines: [
        ...rows.map((row) => ({ ...row, id: makeId('AM') })),
        ...prev.medicines,
      ],
      lastStockUpdate: todayISODate(),
      uploadHistory: [
        makeHistoryRecord(prev.ownerName, rows.length, source),
        ...prev.uploadHistory,
      ],
    }))

  const saveRegistration = (registration: PharmacyRegistration) =>
    setState((prev) => ({
      ...prev,
      registration: {
        ...registration,
        pharmacists: registration.pharmacists.map((item) => ({
          ...item,
          status: 'placeholder',
          photoPlaceholder: true as const,
          note: 'Unverified demo placeholder — replace with verified details and an actual photo.',
        })),
      },
    }))

  const resetDemoData = () => setState(createSeedState())

  return (
    <OwnerContext.Provider
      value={{
        state,
        setOwnerName,
        setQrUrl,
        saveMedicine,
        deleteMedicine,
        importMedicines,
        saveRegistration,
        resetDemoData,
      }}
    >
      {children}
    </OwnerContext.Provider>
  )
}

export function useOwnerStore(): OwnerStore {
  const store = useContext(OwnerContext)
  if (!store) throw new Error('useOwnerStore must be used within OwnerProvider')
  return store
}

