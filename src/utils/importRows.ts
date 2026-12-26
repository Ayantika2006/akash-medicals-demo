import type {
  Medicine,
  MedicineCategory,
  MedicineForm,
  StockStatus,
} from '../data/types'

export const MEDICINE_CATEGORIES: MedicineCategory[] = [
  'Pain & Fever',
  'Antibiotics',
  'Digestive Care',
  'Vitamins & Supplements',
  'Diabetes Care',
  'First Aid',
]

export const MEDICINE_FORMS: MedicineForm[] = [
  'Tablet',
  'Capsule',
  'Gel',
  'Sachet',
  'Solution',
  'Dressing',
  'Gauze',
]

export const STOCK_STATUSES: StockStatus[] = ['in-stock', 'low-stock', 'out-of-stock']

export const CSV_HEADERS = [
  'name',
  'composition',
  'manufacturer',
  'category',
  'form',
  'packSize',
  'priceInr',
  'stockUnits',
  'status',
  'requiresPrescription',
  'shelfLocation',
]

const REQUIRED_HEADERS = ['name', 'form', 'status']

export interface ImportRowResult {
  rowNumber: number
  medicine?: Medicine
  errors: string[]
}

export interface ImportPreview {
  rows: ImportRowResult[]
  validCount: number
  invalidCount: number
  headerErrors: string[]
}

export function parseCsv(text: string): string[][] {
  const rows: string[][] = []
  let row: string[] = []
  let field = ''
  let inQuotes = false
  const content = text.replace(/^\uFEFF/, '')

  for (let i = 0; i < content.length; i += 1) {
    const char = content[i]
    if (inQuotes) {
      if (char === '"') {
        if (content[i + 1] === '"') {
          field += '"'
          i += 1
        } else {
          inQuotes = false
        }
      } else {
        field += char
      }
    } else if (char === '"') {
      inQuotes = true
    } else if (char === ',') {
      row.push(field.trim())
      field = ''
    } else if (char === '\n' || char === '\r') {
      if (char === '\r' && content[i + 1] === '\n') i += 1
      row.push(field.trim())
      if (row.some((cell) => cell !== '')) rows.push(row)
      row = []
      field = ''
    } else {
      field += char
    }
  }

  row.push(field.trim())
  if (row.some((cell) => cell !== '')) rows.push(row)
  return rows
}

function normalizeHeader(key: string): string {
  return key.toLowerCase().replace(/[\s_-]/g, '')
}

export function tableToRows(table: Array<Array<string | number | boolean | Date | null>>): {
  rows: Array<Record<string, string>>
  headerErrors: string[]
} {
  if (table.length === 0) {
    return { rows: [], headerErrors: ['The file is empty.'] }
  }

  const headers = table[0].map((cell) => normalizeHeader(String(cell ?? '')))
  const headerErrors = REQUIRED_HEADERS.filter(
    (required) => !headers.includes(required),
  ).map((required) => `Missing required column "${required}".`)

  const rows = table.slice(1).map((cells) => {
    const record: Record<string, string> = {}
    headers.forEach((header, index) => {
      if (header) record[header] = String(cells[index] ?? '').trim()
    })
    return record
  })

  return { rows, headerErrors }
}

export function normalizeStatus(value: string): StockStatus | null {
  const key = value.trim().toLowerCase().replace(/[\s_-]/g, '')
  if (key === 'instock') return 'in-stock'
  if (key === 'lowstock' || key === 'low') return 'low-stock'
  if (key === 'outofstock' || key === 'out') return 'out-of-stock'
  return null
}

export function normalizeForm(value: string): MedicineForm | null {
  const key = value.trim().toLowerCase()
  return MEDICINE_FORMS.find((form) => form.toLowerCase() === key) ?? null
}

export function normalizeCategory(value: string): MedicineCategory | null {
  const key = value.trim().toLowerCase()
  return MEDICINE_CATEGORIES.find((category) => category.toLowerCase() === key) ?? null
}

export function parseBoolean(value: string): boolean {
  const key = value.trim().toLowerCase()
  return ['true', 'yes', '1', 'rx', 'y'].includes(key)
}

export function buildImportPreview(
  rows: Array<Record<string, string>>,
  headerErrors: string[] = [],
  startRowNumber = 2,
): ImportPreview {
  const results: ImportRowResult[] = rows.map((row, index) => {
    const rowNumber = startRowNumber + index
    const errors: string[] = []
    const name = (row.name ?? '').trim()

    if (name.length < 2) {
      errors.push('Medicine name is required (at least 2 characters).')
    }

    const form = normalizeForm(row.form ?? '')
    if (!form) {
      errors.push(
        `Invalid form "${row.form || ''}". Use one of: ${MEDICINE_FORMS.join(', ')}.`,
      )
    }

    const status = normalizeStatus(row.status ?? '')
    if (!status) {
      errors.push(
        `Invalid status "${row.status || ''}". Use In stock, Low stock or Out of stock.`,
      )
    }

    const rawCategory = (row.category ?? '').trim()
    let category: MedicineCategory = 'First Aid'
    if (rawCategory) {
      const matched = normalizeCategory(rawCategory)
      if (matched) category = matched
      else errors.push(`Unknown category "${rawCategory}".`)
    }

    const priceInr = row.priceinr ? Number(row.priceinr) : 0
    if (!Number.isFinite(priceInr) || priceInr < 0) {
      errors.push(`Invalid price "${row.priceinr}". Use a non-negative number.`)
    }

    const stockUnits = row.stockunits ? Number(row.stockunits) : 0
    if (!Number.isInteger(stockUnits) || stockUnits < 0) {
      errors.push(`Invalid units "${row.stockunits}". Use a non-negative whole number.`)
    }

    if (errors.length > 0 || !form || !status) {
      return { rowNumber, errors }
    }

    return {
      rowNumber,
      errors: [],
      medicine: {
        id: '',
        name,
        composition: (row.composition ?? '').trim() || 'Not specified',
        manufacturer: (row.manufacturer ?? '').trim() || 'Sample entry',
        category,
        form,
        packSize: (row.packsize ?? '').trim() || 'Standard pack',
        priceInr,
        stockUnits,
        status,
        requiresPrescription: parseBoolean(row.requiresprescription ?? ''),
        shelfLocation: (row.shelflocation ?? '').trim() || '—',
      },
    }
  })

  return {
    rows: results,
    validCount: headerErrors.length > 0 ? 0 : results.filter((r) => r.medicine).length,
    invalidCount: headerErrors.length > 0 ? results.length : results.filter((r) => !r.medicine).length,
    headerErrors,
  }
}

export function validateMedicineInput(input: {
  name: string
  form: string
  status: string
  priceInr: string
  stockUnits: string
}): string[] {
  const errors: string[] = []
  if (input.name.trim().length < 2) errors.push('Medicine name must be at least 2 characters.')
  if (!normalizeForm(input.form)) errors.push(`Select a valid medicine form.`)
  if (!normalizeStatus(input.status)) errors.push('Select a valid availability status.')

  const price = Number(input.priceInr)
  if (!Number.isFinite(price) || price < 0) errors.push('Price must be a non-negative number.')

  const units = Number(input.stockUnits)
  if (!Number.isInteger(units) || units < 0) errors.push('Stock units must be a non-negative whole number.')

  return errors
}

export const SAMPLE_CSV = `${CSV_HEADERS.join(',')}
Sample Paracetamol 500 Tablet,Paracetamol 500 mg,Sample Labs,Pain & Fever,Tablet,Strip of 15 tablets,30,40,In stock,no,A-10
Sample Vitamin C Capsule,Vitamin C 500 mg,Sample Wellness,Vitamins & Supplements,Capsule,Strip of 10 capsules,65,6,Low stock,yes,D-10
`

export function downloadSampleCsv(): void {
  const blob = new Blob([SAMPLE_CSV], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = 'akash-medicals-sample-stock.csv'
  document.body.appendChild(link)
  link.click()
  link.remove()
  URL.revokeObjectURL(url)
}
