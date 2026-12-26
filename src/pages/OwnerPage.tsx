import { NavLink, Outlet } from 'react-router-dom'
import {
  Clock,
  FileText,
  History,
  LayoutDashboard,
  Package,
  QrCode,
} from 'lucide-react'
import { ResetDemoButton } from '../components/owner/ResetDemoButton'
import { Seo } from '../components/ui/Seo'
import { daysSince, formatStoredDate, useOwnerStore } from '../utils/ownerStore'

const ownerNav = [
  { label: 'Overview', to: '/owner', icon: LayoutDashboard, end: true },
  { label: 'Stock Management', to: '/owner/stock', icon: Package, end: false },
  { label: 'Pharmacy Details', to: '/owner/details', icon: FileText, end: false },
  { label: 'Upload History', to: '/owner/history', icon: History, end: false },
  { label: 'Counter QR', to: '/owner/qr', icon: QrCode, end: false },
]

export function OwnerPage() {
  const { state, setOwnerName } = useOwnerStore()
  const age = daysSince(state.lastStockUpdate)
  const showWeeklyReminder = age !== null && age >= 7

  return (
    <>
      <Seo
        title="Demo Owner Dashboard | Akash Medicals — Gorakhpur"
        description="Local frontend-only owner demonstration for Akash Medicals: manage sample stock, demo licence placeholders, upload history and a printable counter QR standee."
      />
      <section className="owner-header">
        <div className="container">
          <span className="eyebrow">Local demonstration · No login or backend</span>
          <div className="owner-header__top">
            <div>
              <h1>Demo owner dashboard</h1>
              <p>
                A local-only workspace for exploring stock management, demo registration entries,
                upload history and a printable QR standee. Changes stay in this browser.
              </p>
              <div className="page-header__badges">
                <span className="badge badge-amber">LOCAL DEMO SESSION</span>
                <span className="badge">Akash Medicals · Gorakhpur</span>
              </div>
            </div>
            <div className="owner-session-card">
              <label htmlFor="owner-name">Demo owner name</label>
              <input
                id="owner-name"
                className="input"
                value={state.ownerName}
                onChange={(event) => setOwnerName(event.target.value)}
                placeholder="Demo Owner"
              />
              <span className="notice-muted">
                Used in upload history only — not real authentication.
              </span>
            </div>
          </div>
        </div>
      </section>

      <div className="owner-bar">
        <div className="container owner-bar__inner">
          <nav className="owner-nav" aria-label="Owner dashboard sections">
            {ownerNav.map((item) => {
              const Icon = item.icon
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) => `owner-nav__link${isActive ? ' active' : ''}`}
                >
                  <Icon size={17} /> {item.label}
                </NavLink>
              )
            })}
          </nav>
          <ResetDemoButton />
        </div>
      </div>

      <section className="owner-content">
        <div className="container">
          {showWeeklyReminder && (
            <div className="owner-reminder" role="status">
              <Clock size={20} />
              <div>
                <strong>Weekly stock review reminder</strong>
                <p>
                  Stock was last updated {age} days ago ({formatStoredDate(state.lastStockUpdate!)}).
                  Please review and refresh your demo catalogue.
                </p>
              </div>
            </div>
          )}
          <Outlet />
        </div>
      </section>
    </>
  )
}
