import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { storeInfo } from '../../data/store'
import { Navbar } from './Navbar'
import { MobileMenu } from './MobileMenu'

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <Navbar />
        <div className="navbar__actions">
          <a className="navbar__phone" href={storeInfo.phoneHref}>
            {storeInfo.phoneDisplay}
          </a>
          <button
            type="button"
            className="navbar__toggle"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      {menuOpen && <MobileMenu onNavigate={() => setMenuOpen(false)} />}
    </header>
  )
}
