import { lazy, Suspense } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Cross,
  MapPin,
  MessageCircle,
  Package,
  Phone,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Store,
} from 'lucide-react'
import { PlaceholderBanner } from '../components/ui/PlaceholderBanner'
import { Seo } from '../components/ui/Seo'
import { weeklyStock, weeklyStockHeading, weeklyStockNote } from '../data/home'
import { stockDisclaimer } from '../data/medicines'
import { highlights, pharmacistDetails, services, storeInfo } from '../data/store'
import { formatCurrency, getStatusLabel, joinClasses } from '../utils/format'
import { useOwnerStore } from '../utils/ownerStore'

const PharmacyScene = lazy(() =>
  import('../components/three/PharmacyScene').then((module) => ({
    default: module.PharmacyScene,
  })),
)

const serviceIcons = [ShieldCheck, Sparkles, Phone, Package]

export function HomePage() {
  const { state } = useOwnerStore()
  const snapshot = state.medicines.length > 0 ? state.medicines.slice(0, 3) : weeklyStock
  const liveHighlights = highlights.map((item) =>
    item.label === 'Catalogued demo items'
      ? { ...item, value: String(state.medicines.length) }
      : item,
  )

  return (
    <>
      <Seo
        title="Akash Medicals | Your Neighbourhood Pharmacy Demo — Gorakhpur"
        description="Welcome to Akash Medicals, a premium pharmacy demo in Betiahata, Shastri Chowk Road, Gorakhpur. Explore sample stock, pharmacy details and contact options."
      />
      <section className="hero">
        <div className="hero__orb hero__orb--one" aria-hidden="true" />
        <div className="hero__orb hero__orb--two" aria-hidden="true" />
        <div className="container hero__grid">
          <div className="hero__content">
            <div className="hero__brand-pill">
              <span className="hero__brand-icon">
                <Cross size={16} strokeWidth={2.6} />
              </span>
              <span>
                <strong>{storeInfo.name}</strong>
                <span className="hero__brand-divider" />
                {storeInfo.area}, {storeInfo.city}
              </span>
            </div>

            <span className="eyebrow">Premium pharmacy demo · Uttar Pradesh</span>
            <h1 className="hero__title">
              Your neighbourhood <span>pharmacy</span>
            </h1>
            <p className="hero__copy">
              Welcome to {storeInfo.name} on {storeInfo.address}. A calm, considered space for
              everyday medicines, clear guidance and warm local care — presented as a frontend demo.
            </p>

            <div className="hero__actions">
              <a className="btn btn-mint" href={storeInfo.phoneHref}>
                <Phone size={17} /> Call the Store
              </a>
              <a
                className="btn btn-glass"
                href={storeInfo.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={17} /> WhatsApp
              </a>
              <Link className="btn btn-primary-light" to="/stock">
                <Package size={17} /> Check Stock
              </Link>
            </div>

            <div className="hero__meta">
              <span className="hero__meta-item">
                <MapPin size={16} /> {storeInfo.address}
              </span>
              <span className="hero__meta-item">
                <Clock size={16} /> {storeInfo.demoHours}
              </span>
            </div>
          </div>

          <div className="hero__visual">
            <div className="hero__visual-glow" aria-hidden="true" />
            <Suspense fallback={<div className="hero-canvas__loading" />}>
              <PharmacyScene />
            </Suspense>
            <div className="hero__visual-caption">
              <span className="hero__visual-caption-icon">
                <Sparkles size={15} />
              </span>
              <span>Interactive 3D pharmacy display · frontend concept</span>
            </div>
          </div>
        </div>
      </section>

      <section className="highlight-strip" aria-label="Demo at a glance">
        <div className="container highlight-strip__grid">
          {liveHighlights.map((item) => (
            <div className="highlight" key={item.label}>
              <div className="highlight__value">{item.value}</div>
              <div className="highlight__label">{item.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading section-heading--split">
            <div>
              <span className="eyebrow">About {storeInfo.name}</span>
              <h2 className="section-title">Care that feels personal, information that feels clear.</h2>
            </div>
            <p className="section-subtitle">
              Located in {storeInfo.area} along {storeInfo.address}, this demo brings together a
              welcoming pharmacy identity with an easy way to explore everyday healthcare essentials.
            </p>
          </div>

          <div className="about-grid">
            <div className="grid-2">
              {services.map((service, index) => {
                const Icon = serviceIcons[index] ?? Sparkles
                return (
                  <article className="card feature-card" key={service.title}>
                    <div className="feature-card__icon">
                      <Icon size={22} />
                    </div>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                  </article>
                )
              })}
            </div>

            <aside className="card about-card">
              <div className="about-card__head">
                <span className="about-card__icon">
                  <Store size={22} />
                </span>
                <div>
                  <h3>{storeInfo.name}</h3>
                  <p>{storeInfo.establishedLabel}</p>
                </div>
              </div>
              <div className="field-list">
                <div className="field-row">
                  <span className="field-row__label">Location</span>
                  <span className="field-row__value">{storeInfo.address}</span>
                </div>
                <div className="field-row">
                  <span className="field-row__label">Phone</span>
                  <a className="field-row__value" href={storeInfo.phoneHref}>
                    {storeInfo.phoneDisplay}
                  </a>
                </div>
                <div className="field-row">
                  <span className="field-row__label">Hours</span>
                  <span className="field-row__value">{storeInfo.demoHours}</span>
                </div>
              </div>
              <Link className="btn btn-outline about-card__cta" to="/pharmacy-details">
                See pharmacy details <ArrowRight size={16} />
              </Link>
            </aside>
          </div>

          <div style={{ marginTop: '2.25rem' }}>
            <PlaceholderBanner
              title="Demo transparency"
              message="Drug licence and pharmacist details are unverified placeholders, and catalogue values are illustrative. No real registration is claimed on this site."
            />
          </div>
        </div>
      </section>

      <section className="section section--tinted">
        <div className="container">
          <div className="section-heading section-heading--split">
            <div>
              <span className="eyebrow">Catalogue snapshot</span>
              <h2 className="section-title">{weeklyStockHeading}</h2>
              <p className="section-subtitle">{weeklyStockNote}</p>
            </div>
            <Link className="btn btn-primary" to="/stock">
              View full stock <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid-3">
            {snapshot.map((item) => (
              <article className="card stock-preview-card" key={item.id}>
                <div className="stock-preview-card__top">
                  <span className="badge badge-neutral">{item.category}</span>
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
                <h3>{item.name}</h3>
                <p className="stock-preview-card__composition">{item.composition}</p>
                <div className="stock-preview-card__bottom">
                  <div>
                    <span className="stock-preview-card__price">
                      {formatCurrency(item.priceInr)}
                    </span>
                    <span className="stock-preview-card__units">
                      {item.stockUnits} units · {item.shelfLocation}
                    </span>
                  </div>
                  {item.requiresPrescription && <span className="badge badge-amber">Rx</span>}
                </div>
              </article>
            ))}
          </div>

          <div className="stock-preview__footer">
            <p className="notice-muted">{stockDisclaimer}</p>
            <Link className="link-arrow" to="/stock">
              Search all {state.medicines.length} sample items <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="pharmacist-panel">
            <div className="pharmacist-panel__intro">
              <span className="eyebrow">Professional guidance</span>
              <h2 className="section-title">Registered pharmacist</h2>
              <p>
                A registered pharmacist is central to safe dispensing and clear counselling. On this
                demo, all identity and registration fields are deliberately marked as unverified
                placeholders.
              </p>
              <div className="pharmacist-panel__badges">
                <span className="badge badge-amber">NAME · PLACEHOLDER</span>
                <span className="badge badge-amber">REGISTRATION · UNVERIFIED</span>
              </div>
              <Link className="btn btn-mint" to="/pharmacy-details">
                View Pharmacy Details <ArrowRight size={16} />
              </Link>
              <p className="pharmacist-panel__note">
                <ShieldAlert size={15} /> Licence details are also clearly marked placeholders.
              </p>
            </div>

            <div className="pharmacist-panel__details">
              <div className="pharmacist-panel__detail-head">
                <span className="about-card__icon">
                  <ShieldCheck size={22} />
                </span>
                <div>
                  <h3>What pharmacist care includes</h3>
                  <p>Illustrative responsibilities shown in the demo</p>
                </div>
              </div>
              <ul className="bullet-list">
                {pharmacistDetails.responsibilities.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={17} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-section">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">Find us in Gorakhpur</span>
            <h2 className="section-title">Location &amp; contact</h2>
            <p className="section-subtitle">
              {storeInfo.name} is placed in {storeInfo.area}, off {storeInfo.address} — reach out to
              learn more about this pharmacy concept.
            </p>
          </div>

          <div className="contact-grid">
            <article className="card location-card">
              <div className="location-card__map" aria-hidden="true">
                <div className="location-card__grid" />
                <span className="location-card__pin">
                  <MapPin size={26} />
                </span>
                <span className="location-card__map-label">{storeInfo.area}</span>
              </div>
              <div className="location-card__body">
                <span className="eyebrow">Address</span>
                <h3>{storeInfo.name}</h3>
                <p>{storeInfo.address}</p>
                <p className="notice-muted">
                  {storeInfo.city}, {storeInfo.state}
                </p>
              </div>
            </article>

            <article className="card contact-card">
              <h3>Reach the store</h3>
              <div className="contact-card__list">
                <a className="contact-card__row" href={storeInfo.phoneHref}>
                  <span className="contact-card__icon">
                    <Phone size={19} />
                  </span>
                  <span>
                    <small>Call the Store</small>
                    <strong>{storeInfo.phoneDisplay}</strong>
                  </span>
                  <ArrowRight size={17} className="contact-card__arrow" />
                </a>
                <a
                  className="contact-card__row"
                  href={storeInfo.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="contact-card__icon">
                    <MessageCircle size={19} />
                  </span>
                  <span>
                    <small>WhatsApp</small>
                    <strong>Message {storeInfo.name}</strong>
                  </span>
                  <ArrowRight size={17} className="contact-card__arrow" />
                </a>
                <div className="contact-card__row contact-card__row--static">
                  <span className="contact-card__icon">
                    <Clock size={19} />
                  </span>
                  <span>
                    <small>Demo hours</small>
                    <strong>9:00 AM – 9:00 PM (illustrative)</strong>
                  </span>
                </div>
              </div>
              <div className="contact-card__actions">
                <a className="btn btn-primary" href={storeInfo.phoneHref}>
                  <Phone size={16} /> Call now
                </a>
                <Link className="btn btn-outline" to="/owner">
                  Owner dashboard <ArrowRight size={16} />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  )
}
