import { Clock, Cross, MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { navItems } from '../../data/navigation'
import { storeInfo } from '../../data/store'

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <Link to="/" className="brand" aria-label="Akash Medicals home">
              <span className="brand__mark">
                <Cross size={24} strokeWidth={2.4} />
              </span>
              <span>
                <span className="brand__name">{storeInfo.name}</span>
                <span className="brand__sub">Gorakhpur · Demo</span>
              </span>
            </Link>
            <p className="footer__about">{storeInfo.description}</p>
          </div>

          <div>
            <h2 className="footer__heading">Explore</h2>
            <ul className="footer__list">
              {navItems.map((item) => (
                <li key={item.to}>
                  <Link to={item.to}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="footer__heading">Visit &amp; Contact</h2>
            <ul className="footer__list">
              <li className="footer__contact-item">
                <MapPin size={17} />
                <span>{storeInfo.address}</span>
              </li>
              <li className="footer__contact-item">
                <Phone size={17} />
                <a href={storeInfo.phoneHref}>{storeInfo.phoneDisplay}</a>
              </li>
              <li className="footer__contact-item">
                <Clock size={17} />
                <span>{storeInfo.demoHours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} {storeInfo.name} — Frontend demo concept.</span>
          <span>Licence &amp; pharmacist details are unverified placeholders.</span>
        </div>
      </div>
    </footer>
  )
}
