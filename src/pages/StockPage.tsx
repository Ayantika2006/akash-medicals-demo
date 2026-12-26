import { useMemo, useState } from 'react'
import {
  CalendarClock,
  FileWarning,
  PackageSearch,
  Phone,
  RotateCcw,
  Search,
  ShieldAlert,
  X,
} from 'lucide-react'
import { PageHeader } from '../components/ui/PageHeader'
import { Seo } from '../components/ui/Seo'
import {
  availabilityConfirmationNote,
  prescriptionReminder,
  stockDisclaimer,
  stockLastUpdated,
} from '../data/medicines'
import { storeInfo } from '../data/store'
import type { MedicineCategory, MedicineForm, StockStatus } from '../data/types'
import { filterMedicines, formatCurrency, getStatusLabel, joinClasses } from '../utils/format'
import { formatStoredDate, useOwnerStore } from '../utils/ownerStore'

const categories: Array<MedicineCategory | 'All'> = [
  'All',
  'Pain & Fever',
  'Antibiotics',
  'Digestive Care',
  'Vitamins & Supplements',
  'Diabetes Care',
  'First Aid',
]

const statuses: Array<StockStatus | 'All'> = ['All', 'in-stock', 'low-stock', 'out-of-stock']

export function StockPage() {
  const { state } = useOwnerStore()
  const medicines = state.medicines
  const updatedLabel = state.lastStockUpdate
    ? formatStoredDate(state.lastStockUpdate)
    : stockLastUpdated

  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<MedicineCategory | 'All'>('All')
  const [form, setForm] = useState<MedicineForm | 'All'>('All')
  const [status, setStatus] = useState<StockStatus | 'All'>('All')
  const [prescriptionOnly, setPrescriptionOnly] = useState(false)

  const forms = useMemo(
    () => ['All', ...Array.from(new Set(medicines.map((item) => item.form))).sort()] as Array<MedicineForm | 'All'>,
    [medicines],
  )

  const results = useMemo(
    () => filterMedicines(medicines, { query, category, form, status, prescriptionOnly }),
    [medicines, query, category, form, status, prescriptionOnly],
  )

  const counts = useMemo(
    () => ({
      'in-stock': medicines.filter((item) => item.status === 'in-stock').length,
      'low-stock': medicines.filter((item) => item.status === 'low-stock').length,
      'out-of-stock': medicines.filter((item) => item.status === 'out-of-stock').length,
    }),
    [medicines],
  )

  const hasFilters =
    query !== '' ||
    category !== 'All' ||
    form !== 'All' ||
    status !== 'All' ||
    prescriptionOnly

  const clearFilters = () => {
    setQuery('')
    setCategory('All')
    setForm('All')
    setStatus('All')
    setPrescriptionOnly(false)
  }

  return (
    <>
      <Seo
        title="Medicine Stock Catalogue | Akash Medicals — Gorakhpur"
        description="Search illustrated sample medicine stock at Akash Medicals in Betiahata, Gorakhpur. Filter by form, category, availability and prescription status. Call to confirm availability."
      />

      <PageHeader
        eyebrow="Sample catalogue"
        title="Medicine stock"
        description="Browse illustrative stock records by name, composition or manufacturer. Filter by category, medicine form and availability — no cart or online ordering."
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Stock' }]}
        badges={
          <>
            <span className="badge badge-amber">ILLUSTRATIVE DATA · NOT FOR PURCHASE</span>
            <span className="badge">Last updated: {updatedLabel}</span>
          </>
        }
      />

      <section className="section">
        <div className="container">
          <div className="card stock-meta">
            <span className="stock-meta__updated">
              <CalendarClock size={17} /> Last updated: <strong>{updatedLabel}</strong>
            </span>
            <div className="stock-meta__counts">
              <span className="badge badge-mint">In stock · {counts['in-stock']}</span>
              <span className="badge badge-amber">Low stock · {counts['low-stock']}</span>
              <span className="badge badge-red">Out of stock · {counts['out-of-stock']}</span>
            </div>
          </div>

          <div className="card filters">
            <div className="filters__grid">
              <div className="field">
                <label htmlFor="stock-search">Search medicines</label>
                <div className="search-field">
                  <Search size={18} aria-hidden="true" />
                  <input
                    id="stock-search"
                    className="input"
                    type="search"
                    placeholder="Name, salt composition, manufacturer or ID"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                  />
                  {query && (
                    <button
                      type="button"
                      className="search-field__clear"
                      aria-label="Clear search"
                      onClick={() => setQuery('')}
                    >
                      <X size={16} />
                    </button>
                  )}
                </div>
              </div>

              <div className="field">
                <label htmlFor="stock-category">Category</label>
                <select
                  id="stock-category"
                  className="select"
                  value={category}
                  onChange={(event) => setCategory(event.target.value as MedicineCategory | 'All')}
                >
                  {categories.map((option) => (
                    <option key={option} value={option}>
                      {option === 'All' ? 'All categories' : option}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label htmlFor="stock-form">Medicine form</label>
                <select
                  id="stock-form"
                  className="select"
                  value={form}
                  onChange={(event) => setForm(event.target.value as MedicineForm | 'All')}
                >
                  {forms.map((option) => (
                    <option key={option} value={option}>
                      {option === 'All' ? 'All forms' : option}
                    </option>
                  ))}
                </select>
              </div>

              <label className="checkbox-field">
                <input
                  type="checkbox"
                  checked={prescriptionOnly}
                  onChange={(event) => setPrescriptionOnly(event.target.checked)}
                />
                Prescription only (Rx)
              </label>
            </div>

            <div className="status-filters" role="group" aria-label="Availability filters">
              <span className="status-filters__label">Availability:</span>
              {statuses.map((option) => (
                <button
                  type="button"
                  key={option}
                  aria-pressed={status === option}
                  className={joinClasses(
                    'chip',
                    status === option && 'chip--active',
                    option === 'in-stock' && 'chip--mint',
                    option === 'low-stock' && 'chip--amber',
                    option === 'out-of-stock' && 'chip--red',
                  )}
                  onClick={() => setStatus(option)}
                >
                  {option === 'All' ? 'All statuses' : getStatusLabel(option)}
                </button>
              ))}
            </div>

            <div className="filters__footer">
              <span>
                Showing <strong>{results.length}</strong> of {medicines.length} sample items
              </span>
              <button
                type="button"
                className="btn btn-outline btn--small"
                onClick={clearFilters}
                disabled={!hasFilters}
              >
                <RotateCcw size={15} /> Reset filters
              </button>
            </div>
          </div>

          {results.length === 0 ? (
            <div className="card empty-state">
              <PackageSearch size={36} />
              <h3>No matching sample items</h3>
              <p>
                Try a broader search term, choose a different medicine form or reset your filters.
                You can also call {storeInfo.phoneDisplay} to ask about a specific medicine.
              </p>
              <div className="empty-state__actions">
                <button type="button" className="btn btn-primary" onClick={clearFilters}>
                  <RotateCcw size={16} /> Reset filters
                </button>
                <a className="btn btn-outline" href={storeInfo.phoneHref}>
                  <Phone size={16} /> Call the Store
                </a>
              </div>
            </div>
          ) : (
            <>
              <div className="stock-table-wrap stock-catalogue__table">
                <table className="stock-table">
                  <thead>
                    <tr>
                      <th>Medicine</th>
                      <th>Form</th>
                      <th>Category</th>
                      <th>Pack size</th>
                      <th>Shelf</th>
                      <th>Units</th>
                      <th>Price</th>
                      <th>Availability</th>
                    </tr>
                  </thead>
                  <tbody>
                    {results.map((item) => (
                      <tr key={item.id}>
                        <td>
                          <span className="stock-table__name">{item.name}</span>
                          <span className="stock-table__sub">{item.composition}</span>
                          <br />
                          <span className="stock-table__sub">
                            {item.manufacturer} · {item.id}
                          </span>
                        </td>
                        <td>{item.form}</td>
                        <td>{item.category}</td>
                        <td>{item.packSize}</td>
                        <td>{item.shelfLocation}</td>
                        <td>{item.stockUnits}</td>
                        <td className="stock-table__price">{formatCurrency(item.priceInr)}</td>
                        <td>
                          <div className="stock-status-cell">
                            <span
                              className={joinClasses(
                                'badge',
                                item.status === 'in-stock' && 'badge-mint',
                                item.status === 'low-stock' && 'badge-amber',
                                item.status === 'out-of-stock' && 'badge-red',
                              )}
                            >
                              {item.status === 'low-stock' ? 'Low stock' : getStatusLabel(item.status)}
                            </span>
                            {item.requiresPrescription && (
                              <span className="badge badge-neutral">Rx · Prescription</span>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="stock-catalogue__cards">
                {results.map((item) => (
                  <article className="card stock-item-card" key={item.id}>
                    <div className="stock-item-card__top">
                      <span className="badge badge-neutral">{item.form}</span>
                      <span
                        className={joinClasses(
                          'badge',
                          item.status === 'in-stock' && 'badge-mint',
                          item.status === 'low-stock' && 'badge-amber',
                          item.status === 'out-of-stock' && 'badge-red',
                        )}
                      >
                        {item.status === 'low-stock' ? 'Low stock' : getStatusLabel(item.status)}
                      </span>
                    </div>
                    <h3>{item.name}</h3>
                    <p className="stock-item-card__sub">{item.composition}</p>
                    <p className="stock-item-card__sub">
                      {item.category} · {item.packSize}
                    </p>
                    <div className="stock-item-card__meta">
                      <span>Shelf {item.shelfLocation} · {item.stockUnits} units</span>
                      <strong>{formatCurrency(item.priceInr)}</strong>
                    </div>
                    {item.requiresPrescription && (
                      <span className="badge badge-neutral">Rx · Valid prescription required</span>
                    )}
                  </article>
                ))}
              </div>
            </>
          )}

          <div className="stock-notices">
            <div className="stock-callout stock-callout--call">
              <span className="stock-callout__icon">
                <Phone size={20} />
              </span>
              <div>
                <strong>Call to confirm availability</strong>
                <p>{availabilityConfirmationNote}</p>
              </div>
              <a className="btn btn-primary btn--small" href={storeInfo.phoneHref}>
                Call {storeInfo.phoneDisplay}
              </a>
            </div>

            <div className="stock-callout stock-callout--rx">
              <span className="stock-callout__icon">
                <FileWarning size={20} />
              </span>
              <div>
                <strong>Valid prescription reminder</strong>
                <p>{prescriptionReminder}</p>
              </div>
            </div>

            <div className="placeholder-banner">
              <ShieldAlert size={20} />
              <div>
                <strong>Sample data notice</strong>
                <p>{stockDisclaimer}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
