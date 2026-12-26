import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Boxes,
  FileText,
  History,
  PackageCheck,
  PackageX,
  QrCode,
  ShieldCheck,
  TriangleAlert,
} from 'lucide-react'
import { formatStoredDate, useOwnerStore } from '../../utils/ownerStore'

export function OwnerOverview() {
  const { state } = useOwnerStore()
  const counts = {
    total: state.medicines.length,
    inStock: state.medicines.filter((item) => item.status === 'in-stock').length,
    lowStock: state.medicines.filter((item) => item.status === 'low-stock').length,
    outOfStock: state.medicines.filter((item) => item.status === 'out-of-stock').length,
  }

  const metrics = [
    { label: 'Total medicines', value: counts.total, icon: Boxes },
    { label: 'In stock', value: counts.inStock, icon: PackageCheck },
    { label: 'Low stock', value: counts.lowStock, icon: TriangleAlert },
    { label: 'Out of stock', value: counts.outOfStock, icon: PackageX },
  ]

  const sections = [
    {
      title: 'Stock Management',
      to: '/owner/stock',
      description: 'Add, edit, delete or import medicines with CSV and Excel.',
      icon: Boxes,
    },
    {
      title: 'Pharmacy Details',
      to: '/owner/details',
      description: 'Edit demo licence and pharmacist placeholders.',
      icon: FileText,
    },
    {
      title: 'Upload History',
      to: '/owner/history',
      description: `${state.uploadHistory.length} recorded demo update${state.uploadHistory.length === 1 ? '' : 's'}.`,
      icon: History,
    },
    {
      title: 'Counter QR',
      to: '/owner/qr',
      description: 'Create a real QR code and printable A5 standee.',
      icon: QrCode,
    },
  ]

  return (
    <>
      <div className="owner-subhead">
        <div>
          <span className="eyebrow">Overview</span>
          <h2 className="section-title">Your local demo workspace</h2>
          <p className="section-subtitle">
            All figures and records below come from browser storage. Last stock update:{' '}
            <strong>
              {state.lastStockUpdate ? formatStoredDate(state.lastStockUpdate) : 'Not yet updated'}
            </strong>
            .
          </p>
        </div>
        <Link className="btn btn-primary" to="/owner/stock">
          Manage stock <ArrowRight size={16} />
        </Link>
      </div>

      <div className="grid-4">
        {metrics.map((metric) => {
          const Icon = metric.icon
          return (
            <article className="card stat-card" key={metric.label}>
              <div className="stat-card__top">
                <span className="stat-card__icon">
                  <Icon size={20} />
                </span>
              </div>
              <div className="stat-card__label">{metric.label}</div>
              <div className="stat-card__value">{metric.value}</div>
            </article>
          )
        })}
      </div>

      <div className="section-subhead">
        <div>
          <span className="eyebrow">Navigate</span>
          <h2 className="section-title">Owner tools</h2>
        </div>
      </div>

      <div className="grid-2">
        {sections.map((section) => {
          const Icon = section.icon
          return (
            <Link className="card owner-tool-card" to={section.to} key={section.to}>
              <span className="owner-tool-card__icon">
                <Icon size={22} />
              </span>
              <span>
                <strong>{section.title}</strong>
                <small>{section.description}</small>
              </span>
              <ArrowRight size={19} className="owner-tool-card__arrow" />
            </Link>
          )
        })}
      </div>

      <div className="card owner-notice">
        <ShieldCheck size={22} />
        <div>
          <strong>Local demonstration only</strong>
          <p>
            This dashboard uses localStorage — no backend, real authentication, payments or online
            ordering. Public stock and pharmacy details pages update immediately from your edits.
          </p>
        </div>
      </div>
    </>
  )
}
