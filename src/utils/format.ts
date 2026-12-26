import type { Medicine, MedicineCategory, MedicineForm, StockStatus } from '../data/types'

export function formatCurrency(amountInr: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amountInr)
}

export function getStatusLabel(status: StockStatus): string {
  switch (status) {
    case 'in-stock':
      return 'In stock'
    case 'low-stock':
      return 'Low stock'
    case 'out-of-stock':
      return 'Out of stock'
  }
}

export interface StockFilters {
  query: string
  category: MedicineCategory | 'All'
  form: MedicineForm | 'All'
  status: StockStatus | 'All'
  prescriptionOnly: boolean
}

export function filterMedicines(medicines: Medicine[], filters: StockFilters): Medicine[] {
  const query = filters.query.trim().toLowerCase()

  return medicines.filter((medicine) => {
    const matchesQuery =
      query.length === 0 ||
      [medicine.name, medicine.composition, medicine.manufacturer, medicine.category, medicine.form, medicine.id]
        .join(' ')
        .toLowerCase()
        .includes(query)

    const matchesCategory =
      filters.category === 'All' || medicine.category === filters.category

    const matchesForm = filters.form === 'All' || medicine.form === filters.form

    const matchesStatus =
      filters.status === 'All' || medicine.status === filters.status

    const matchesPrescription =
      !filters.prescriptionOnly || medicine.requiresPrescription

    return (
      matchesQuery && matchesCategory && matchesForm && matchesStatus && matchesPrescription
    )
  })
}

export function joinClasses(...values: Array<string | false | null | undefined>): string {
  return values.filter(Boolean).join(' ')
}
