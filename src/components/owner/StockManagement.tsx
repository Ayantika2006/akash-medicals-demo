import { useRef, useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import {
  CheckCircle2,
  Download,
  FileSpreadsheet,
  FileUp,
  Pencil,
  Plus,
  RotateCcw,
  ShieldAlert,
  Trash2,
} from 'lucide-react'
import {
  MEDICINE_CATEGORIES,
  MEDICINE_FORMS,
  STOCK_STATUSES,
  buildImportPreview,
  downloadSampleCsv,
  normalizeForm,
  normalizeStatus,
  parseCsv,
  tableToRows,
  validateMedicineInput,
} from '../../utils/importRows'
import {
  daysSince,
  formatStoredDate,
  todayISODate,
  useOwnerStore,
} from '../../utils/ownerStore'
import type {
  Medicine,
  MedicineCategory,
  MedicineForm,
  StockStatus,
} from '../../data/types'
import type { ImportPreview } from '../../utils/importRows'
import { formatCurrency, getStatusLabel, joinClasses } from '../../utils/format'

interface FormState {
  id: string | null
  name: string
  composition: string
  manufacturer: string
  category: MedicineCategory
  form: MedicineForm
  packSize: string
  priceInr: string
  stockUnits: string
  status: StockStatus
  requiresPrescription: boolean
  shelfLocation: string
}

const emptyForm: FormState = {
  id: null,
  name: '',
  composition: '',
  manufacturer: 'Sample entry',
  category: 'Pain & Fever',
  form: 'Tablet',
  packSize: 'Strip of 15 tablets',
  priceInr: '0',
  stockUnits: '0',
  status: 'in-stock',
  requiresPrescription: false,
  shelfLocation: '—',
}

export function StockManagement() {
  const { state, saveMedicine, deleteMedicine, importMedicines } = useOwnerStore()
  const [form, setForm] = useState<FormState>(emptyForm)
  const [formErrors, setFormErrors] = useState<string[]>([])
  const [notice, setNotice] = useState<string | null>(null)
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [preview, setPreview] = useState<ImportPreview | null>(null)
  const [importSource, setImportSource] = useState<'csv' | 'xlsx' | null>(null)
  const [importError, setImportError] = useState<string | null>(null)
  const [importing, setImporting] = useState(false)
  const formRef = useRef<HTMLDivElement>(null)

  const age = daysSince(state.lastStockUpdate)

  const updateField = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  const startEdit = (medicine: Medicine) => {
    setForm({
      id: medicine.id,
      name: medicine.name,
      composition: medicine.composition,
      manufacturer: medicine.manufacturer,
      category: medicine.category,
      form: medicine.form,
      packSize: medicine.packSize,
      priceInr: String(medicine.priceInr),
      stockUnits: String(medicine.stockUnits),
      status: medicine.status,
      requiresPrescription: medicine.requiresPrescription,
      shelfLocation: medicine.shelfLocation,
    })
    setFormErrors([])
    setNotice(null)
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const errors = validateMedicineInput(form)
    if (errors.length > 0) {
      setFormErrors(errors)
      return
    }

    const medicine: Medicine = {
      id: form.id ?? '',
      name: form.name.trim(),
      composition: form.composition.trim() || 'Not specified',
      manufacturer: form.manufacturer.trim() || 'Sample entry',
      category: form.category,
      form: normalizeForm(form.form) ?? 'Tablet',
      packSize: form.packSize.trim() || 'Standard pack',
      priceInr: Number(form.priceInr),
      stockUnits: Number(form.stockUnits),
      status: normalizeStatus(form.status) ?? 'in-stock',
      requiresPrescription: form.requiresPrescription,
      shelfLocation: form.shelfLocation.trim() || '—',
    }

    saveMedicine(medicine, !form.id)
    setForm(emptyForm)
    setFormErrors([])
    setNotice(`${medicine.name} ${form.id ? 'updated' : 'added'} on ${formatStoredDate(todayISODate())}.`)
  }

  const handleFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return

    setImportError(null)
    setPreview(null)
    setImporting(true)

    try {
      const ext = file.name.split('.').pop()?.toLowerCase()
      let table: Array<Array<string | number | boolean | Date | null>> = []
      let source: 'csv' | 'xlsx' = 'csv'

      if (ext === 'csv') {
        table = parseCsv(await file.text())
      } else if (ext === 'xlsx' || ext === 'xls') {
        source = 'xlsx'
        const { readSheet } = await import('read-excel-file/browser')
        table = await readSheet(file)
      } else {
        setImportError('Unsupported file. Choose a .csv or .xlsx file.')
        return
      }

      const { rows, headerErrors } = tableToRows(table)
      setImportSource(source)
      setPreview(buildImportPreview(rows, headerErrors, 2))
    } catch {
      setImportError('Could not read this file. Use the sample CSV template as a guide.')
    } finally {
      setImporting(false)
    }
  }

  const saveImport = () => {
    if (!preview || !importSource) return
    if (preview.headerErrors.length > 0 || preview.invalidCount > 0 || preview.validCount === 0) return

    const rows = preview.rows
      .map((row) => row.medicine)
      .filter((item): item is Medicine => Boolean(item))

    importMedicines(rows, importSource)
    setPreview(null)
    setImportSource(null)
    setNotice(`${rows.length} medicine ${rows.length === 1 ? 'row' : 'rows'} imported on ${formatStoredDate(todayISODate())}.`)
  }

  const invalidRowNumbers = preview?.rows
    .filter((row) => row.errors.length > 0)
    .map((row) => row.rowNumber)

  return (
    <div className="owner-panel">
      <div className="owner-subhead">
        <div>
          <span className="eyebrow">Inventory</span>
          <h2 className="section-title">Stock Management</h2>
          <p className="section-subtitle">
            {state.medicines.length} demo entries · Last updated:{' '}
            <strong>
              {state.lastStockUpdate ? formatStoredDate(state.lastStockUpdate) : 'Not yet updated'}
            </strong>
            .
          </p>
        </div>
      </div>

      {age !== null && age >= 7 && (
        <div className="stock-callout stock-callout--rx" role="status">
          <span className="stock-callout__icon">
            <ShieldAlert size={20} />
          </span>
          <div>
            <strong>Weekly reminder</strong>
            <p>It has been {age} days since the last stock update. Review your demo catalogue.</p>
          </div>
        </div>
      )}

      {notice && (
        <div className="owner-success" role="status">
          <CheckCircle2 size={18} /> {notice}
        </div>
      )}

      <div className="owner-section-grid">
        <section className="card panel" ref={formRef} aria-labelledby="medicine-form-heading">
          <div className="owner-card-head">
            <h3 id="medicine-form-heading">
              {form.id ? `Edit ${form.name}` : 'Add medicine'}
            </h3>
            {form.id && (
              <button
                type="button"
                className="link-button"
                onClick={() => {
                  setForm(emptyForm)
                  setFormErrors([])
                }}
              >
                Cancel edit
              </button>
            )}
          </div>

          <form className="owner-form" onSubmit={handleSubmit} noValidate>
            <div className="field">
              <label htmlFor="med-name">Medicine name *</label>
              <input
                id="med-name"
                className="input"
                value={form.name}
                onChange={(event) => updateField('name', event.target.value)}
                placeholder="e.g. Sample Paracetamol 500 Tablet"
              />
            </div>
            <div className="grid-2">
              <div className="field">
                <label htmlFor="med-form">Medicine form *</label>
                <select
                  id="med-form"
                  className="select"
                  value={form.form}
                  onChange={(event) => updateField('form', event.target.value as MedicineForm)}
                >
                  {MEDICINE_FORMS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="med-status">Availability status *</label>
                <select
                  id="med-status"
                  className="select"
                  value={form.status}
                  onChange={(event) => updateField('status', event.target.value as StockStatus)}
                >
                  {STOCK_STATUSES.map((option) => (
                    <option key={option} value={option}>
                      {getStatusLabel(option)}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="grid-2">
              <div className="field">
                <label htmlFor="med-composition">Composition</label>
                <input
                  id="med-composition"
                  className="input"
                  value={form.composition}
                  onChange={(event) => updateField('composition', event.target.value)}
                />
              </div>
              <div className="field">
                <label htmlFor="med-manufacturer">Manufacturer</label>
                <input
                  id="med-manufacturer"
                  className="input"
                  value={form.manufacturer}
                  onChange={(event) => updateField('manufacturer', event.target.value)}
                />
              </div>
            </div>
            <div className="grid-2">
              <div className="field">
                <label htmlFor="med-category">Category</label>
                <select
                  id="med-category"
                  className="select"
                  value={form.category}
                  onChange={(event) => updateField('category', event.target.value as MedicineCategory)}
                >
                  {MEDICINE_CATEGORIES.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="med-pack">Pack size</label>
                <input
                  id="med-pack"
                  className="input"
                  value={form.packSize}
                  onChange={(event) => updateField('packSize', event.target.value)}
                />
              </div>
            </div>
            <div className="grid-2">
              <div className="field">
                <label htmlFor="med-price">Price (INR)</label>
                <input
                  id="med-price"
                  className="input"
                  type="number"
                  min="0"
                  value={form.priceInr}
                  onChange={(event) => updateField('priceInr', event.target.value)}
                />
              </div>
              <div className="field">
                <label htmlFor="med-units">Stock units</label>
                <input
                  id="med-units"
                  className="input"
                  type="number"
                  min="0"
                  value={form.stockUnits}
                  onChange={(event) => updateField('stockUnits', event.target.value)}
                />
              </div>
            </div>
            <div className="grid-2">
              <div className="field">
                <label htmlFor="med-shelf">Shelf location</label>
                <input
                  id="med-shelf"
                  className="input"
                  value={form.shelfLocation}
                  onChange={(event) => updateField('shelfLocation', event.target.value)}
                />
              </div>
              <label className="checkbox-field owner-form__checkbox">
                <input
                  type="checkbox"
                  checked={form.requiresPrescription}
                  onChange={(event) => updateField('requiresPrescription', event.target.checked)}
                />
                Valid prescription required (Rx)
              </label>
            </div>

            {formErrors.length > 0 && (
              <ul className="owner-errors" role="alert">
                {formErrors.map((error) => (
                  <li key={error}>{error}</li>
                ))}
              </ul>
            )}

            <button className="btn btn-primary" type="submit">
              {form.id ? <Pencil size={16} /> : <Plus size={16} />}
              {form.id ? 'Save changes' : 'Add medicine'}
            </button>
          </form>
        </section>

        <section className="card panel" aria-labelledby="import-heading">
          <div className="owner-card-head">
            <h3 id="import-heading">Import CSV or Excel</h3>
            <button type="button" className="link-button" onClick={downloadSampleCsv}>
              <Download size={15} /> Sample CSV template
            </button>
          </div>
          <p className="notice-muted">
            Upload a .csv or .xlsx file with the template columns. Name, medicine form and
            availability status are validated. Nothing is saved until every row is valid.
          </p>

          <div className="import-dropzone">
            <FileSpreadsheet size={28} />
            <label className="btn btn-outline btn--small" htmlFor="stock-import">
              <FileUp size={15} /> Choose file
            </label>
            <input
              id="stock-import"
              type="file"
              accept=".csv,.xlsx,.xls"
              className="visually-hidden"
              onChange={handleFile}
            />
            <span>{importing ? 'Reading file…' : 'CSV or .xlsx up to your browser limit'}</span>
          </div>

          {importError && (
            <div className="owner-errors" role="alert">
              <p>{importError}</p>
            </div>
          )}

          {preview && (
            <div className="import-preview">
              <div className="import-preview__summary">
                <span className="badge badge-mint">Valid: {preview.validCount}</span>
                <span className="badge badge-red">Invalid: {preview.invalidCount}</span>
                {preview.headerErrors.length > 0 && (
                  <span className="badge badge-amber">Header issues</span>
                )}
              </div>

              {preview.headerErrors.length > 0 && (
                <ul className="owner-errors" role="alert">
                  {preview.headerErrors.map((error) => (
                    <li key={error}>{error}</li>
                  ))}
                </ul>
              )}

              {invalidRowNumbers && invalidRowNumbers.length > 0 && (
                <p className="import-preview__invalid" role="alert">
                  Invalid row numbers: <strong>{invalidRowNumbers.join(', ')}</strong>. Fix these
                  rows and upload again — nothing will be saved.
                </p>
              )}

              {preview.rows.length > 0 && (
                <div className="import-preview__table">
                  <table>
                    <thead>
                      <tr>
                        <th>Row</th>
                        <th>Name</th>
                        <th>Form</th>
                        <th>Status</th>
                        <th>Result</th>
                      </tr>
                    </thead>
                    <tbody>
                      {preview.rows.map((row) => (
                        <tr
                          key={row.rowNumber}
                          className={row.errors.length > 0 ? 'row-invalid' : undefined}
                        >
                          <td>{row.rowNumber}</td>
                          <td>{row.medicine?.name ?? '—'}</td>
                          <td>{row.medicine?.form ?? '—'}</td>
                          <td>{row.medicine ? getStatusLabel(row.medicine.status) : '—'}</td>
                          <td>
                            {row.errors.length > 0 ? (
                              <span className="import-preview__error">
                                {row.errors.join(' ')}
                              </span>
                            ) : (
                              <span className="badge badge-mint">Ready</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              <div className="import-preview__actions">
                <button
                  type="button"
                  className="btn btn-primary btn--small"
                  onClick={saveImport}
                  disabled={
                    preview.headerErrors.length > 0 ||
                    preview.invalidCount > 0 ||
                    preview.validCount === 0
                  }
                >
                  Save {preview.validCount} valid {preview.validCount === 1 ? 'row' : 'rows'}
                </button>
                <button
                  type="button"
                  className="btn btn-outline btn--small"
                  onClick={() => {
                    setPreview(null)
                    setImportError(null)
                  }}
                >
                  <RotateCcw size={15} /> Discard preview
                </button>
              </div>
            </div>
          )}
        </section>
      </div>

      <section className="card panel" style={{ marginTop: '1.5rem' }}>
        <div className="owner-card-head">
          <h3>Current demo stock ({state.medicines.length})</h3>
        </div>
        <div className="owner-stock-list">
          {state.medicines.map((item) => (
            <div className="owner-stock-row" key={item.id}>
              <div className="owner-stock-row__main">
                <strong>{item.name}</strong>
                <small>
                  {item.form} · {item.category} · {item.composition}
                </small>
              </div>
              <div className="owner-stock-row__meta">
                <span>{item.stockUnits} units</span>
                <span>{formatCurrency(item.priceInr)}</span>
                <span
                  className={joinClasses(
                    'badge',
                    item.status === 'in-stock' && 'badge-mint',
                    item.status === 'low-stock' && 'badge-amber',
                    item.status === 'out-of-stock' && 'badge-red',
                  )}
                >
                  {getStatusLabel(item.status)}
                </span>
              </div>
              <div className="owner-stock-row__actions">
                <button
                  type="button"
                  className="btn btn-outline btn--small"
                  onClick={() => startEdit(item)}
                >
                  <Pencil size={14} /> Edit
                </button>
                {deleteId === item.id ? (
                  <div className="owner-inline-confirm">
                    <button
                      type="button"
                      className="btn btn-danger btn--small"
                      onClick={() => {
                        deleteMedicine(item.id)
                        setDeleteId(null)
                        setNotice(`${item.name} deleted on ${formatStoredDate(todayISODate())}.`)
                      }}
                    >
                      Confirm
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline btn--small"
                      onClick={() => setDeleteId(null)}
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    className="btn btn-outline btn--small"
                    onClick={() => setDeleteId(item.id)}
                    aria-label={`Delete ${item.name}`}
                  >
                    <Trash2 size={14} /> Delete
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
