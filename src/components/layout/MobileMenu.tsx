import { MapPin, Phone } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { navItems } from '../../data/navigation'
import { storeInfo } from '../../data/store'
import { joinClasses } from '../../utils/format'

interface MobileMenuProps {
  onNavigate: () => void
}

export function MobileMenu({ onNavigate }: MobileMenuProps) {
  return (
    <div className="mobile-menu" id="mobile-menu">
      <div className="container">
        <nav className="mobile-menu__links" aria-label="Mobile navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={onNavigate}
              className={({ isActive }) => joinClasses('nav-link', isActive && 'active')}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="mobile-menu__contact">
          <a href={storeInfo.phoneHref} className="hero__meta-item">
            <Phone size={16} /> {storeInfo.phoneDisplay}
          </a>
          <span className="hero__meta-item">
            <MapPin size={16} /> {storeInfo.address}
          </span>
        </div>
      </div>
    </div>
  )
}
