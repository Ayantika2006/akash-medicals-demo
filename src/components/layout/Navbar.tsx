import { NavLink } from 'react-router-dom'
import { Cross } from 'lucide-react'
import { navItems } from '../../data/navigation'
import { storeInfo } from '../../data/store'
import { joinClasses } from '../../utils/format'

export function Navbar() {
  return (
    <>
      <NavLink to="/" className="brand" aria-label="Akash Medicals home">
        <span className="brand__mark">
          <Cross size={24} strokeWidth={2.4} />
        </span>
        <span>
          <span className="brand__name">{storeInfo.name}</span>
          <span className="brand__sub">Gorakhpur · Demo</span>
        </span>
      </NavLink>
      <nav className="nav-links" aria-label="Primary navigation">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) => joinClasses('nav-link', isActive && 'active')}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </>
  )
}
