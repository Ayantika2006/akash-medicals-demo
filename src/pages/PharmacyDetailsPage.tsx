import {
  BadgeCheck,
  CheckCircle2,
  Clock,
  FileText,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  ShieldAlert,
  UserRound,
} from 'lucide-react'
import { PageHeader } from '../components/ui/PageHeader'
import { PlaceholderBanner } from '../components/ui/PlaceholderBanner'
import { Seo } from '../components/ui/Seo'
import { licenceDetails, pharmacistDetails, storeInfo } from '../data/store'
import type { PharmacistProfile, PlaceholderField } from '../data/types'
import { useOwnerStore } from '../utils/ownerStore'

export function PharmacyDetailsPage() {
  const { state } = useOwnerStore()
  const registration = state.registration

  const licenceFields: PlaceholderField[] = [
    {
      label: 'Firm Name',
      value: registration.firmName || 'Not verified — placeholder',
      note: 'Unverified placeholder — confirm the registered firm name.',
      placeholder: true,
    },
    {
      label: 'Form 20 Licence Number',
      value: registration.form20Number || 'Not verified — Form 20 placeholder',
      note: 'Unverified placeholder — insert the real Form 20 number.',
      placeholder: true,
    },
    {
      label: 'Form 21 Licence Number',
      value: registration.form21Number || 'Not verified — Form 21 placeholder',
      note: 'Unverified placeholder — insert the real Form 21 number.',
      placeholder: true,
    },
    {
      label: 'Form 20 Validity',
      value: registration.form20Validity || 'Not verified — placeholder',
      note: 'Unverified placeholder — insert the actual issue and expiry dates.',
      placeholder: true,
    },
    {
      label: 'Form 21 Validity',
      value: registration.form21Validity || 'Not verified — placeholder',
      note: 'Unverified placeholder — insert the actual issue and expiry dates.',
      placeholder: true,
    },
    {
      label: 'Licence Holder',
      value: registration.licenceHolder || 'Not verified — placeholder',
      note: 'Unverified placeholder — insert the registered licence holder.',
      placeholder: true,
    },
    {
      label: 'Licensed Premises',
      value: registration.licensedPremises || storeInfo.address,
      note: 'Address supplied for this demo; premises approval is unverified.',
      placeholder: true,
    },
  ]

  return (
    <>
      <Seo
        title="Pharmacy Details & Licence Placeholders | Akash Medicals — Gorakhpur"
        description="View the clearly labelled Form 20 and Form 21 licence placeholders, registered pharmacist card placeholders and contact links for Akash Medicals in Betiahata, Gorakhpur."
      />

      <PageHeader
        eyebrow="Licence & pharmacist"
        title="Pharmacy details"
        description="A transparent layout for firm, licence and pharmacist information. Every unverified item below is explicitly marked as a placeholder for this demo."
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Pharmacy Details' }]}
        badges={
          <>
            <span className="badge badge-amber">PLACEHOLDER · UNVERIFIED</span>
            <span className="badge">{storeInfo.address}</span>
          </>
        }
      />

      <section className="section">
        <div className="container">
          <PlaceholderBanner
            title="Placeholder data — not verified"
            message="No real Form 20 or Form 21 drug licence or pharmacist registration is claimed by this demonstration website. Replace every placeholder with verified documents before using this site publicly."
          />

          <section className="card detail-card licence-card" aria-labelledby="licence-heading">
            <div className="detail-card__header">
              <h2 id="licence-heading" className="detail-card__icon">
                <FileText size={22} /> Drug Licence — Form 20 &amp; Form 21
              </h2>
              <span className="badge badge-amber">ALL FIELDS UNVERIFIED PLACEHOLDERS</span>
            </div>
            <p className="detail-card__summary">{licenceDetails.summary}</p>
            <div className="field-grid">
              {licenceFields.map((field) => (
                <PlaceholderFieldRow field={field} key={field.label} />
              ))}
            </div>
          </section>

          <div className="section-subhead">
            <div>
              <span className="eyebrow">Professional team</span>
              <h2 className="section-title">Registered pharmacists</h2>
              <p className="section-subtitle">
                Cards below are structured for multiple pharmacists. Names, registration numbers and
                photos are unverified placeholders.
              </p>
            </div>
            <span className="badge badge-amber">
              {registration.pharmacists.length} PLACEHOLDER PROFILES
            </span>
          </div>

          <div className="grid-2">
            {registration.pharmacists.map((pharmacist) => (
              <PharmacistCard pharmacist={pharmacist} key={pharmacist.id} />
            ))}
          </div>

          <section className="card detail-card" style={{ marginTop: '1.75rem' }}>
            <div className="detail-card__header">
              <h2 className="detail-card__icon">
                <ShieldAlert size={22} /> Illustrative responsibilities
              </h2>
              <span className="badge badge-neutral">Demo guidance</span>
            </div>
            <p className="detail-card__summary">{pharmacistDetails.summary}</p>
            <ul className="bullet-list">
              {pharmacistDetails.responsibilities.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={17} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="card detail-card contact-section-card" aria-labelledby="contact-heading">
            <div className="detail-card__header">
              <h2 id="contact-heading" className="detail-card__icon">
                <MapPin size={22} /> Contact &amp; directions
              </h2>
              <span className="badge badge-mint">Known demo details</span>
            </div>
            <div className="contact-actions">
              <a className="contact-action" href={storeInfo.phoneHref}>
                <span className="contact-action__icon">
                  <Phone size={21} />
                </span>
                <span>
                  <strong>Call the Store</strong>
                  <small>{storeInfo.phoneDisplay}</small>
                </span>
                <Navigation size={17} className="contact-action__arrow" />
              </a>
              <a
                className="contact-action"
                href={storeInfo.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="contact-action__icon">
                  <MessageCircle size={21} />
                </span>
                <span>
                  <strong>WhatsApp</strong>
                  <small>Message {storeInfo.name}</small>
                </span>
                <Navigation size={17} className="contact-action__arrow" />
              </a>
              <a
                className="contact-action"
                href={storeInfo.mapsHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="contact-action__icon">
                  <MapPin size={21} />
                </span>
                <span>
                  <strong>Google Maps</strong>
                  <small>{storeInfo.address}</small>
                </span>
                <Navigation size={17} className="contact-action__arrow" />
              </a>
            </div>
            <div className="contact-meta">
              <span className="hero__meta-item">
                <Clock size={16} /> {storeInfo.demoHours}
              </span>
              <span className="hero__meta-item">
                <BadgeCheck size={16} /> {storeInfo.establishedLabel}
              </span>
            </div>
          </section>
        </div>
      </section>
    </>
  )
}

function PlaceholderFieldRow({ field }: { field: PlaceholderField }) {
  return (
    <div className="field-row field-row--placeholder">
      <div className="field-row__top">
        <span className="field-row__label">{field.label}</span>
        {field.placeholder && <span className="badge badge-amber">PLACEHOLDER</span>}
      </div>
      <span className="field-row__value">{field.value}</span>
      <span className="field-row__note">{field.note}</span>
    </div>
  )
}

function PharmacistCard({ pharmacist }: { pharmacist: PharmacistProfile }) {
  return (
    <article className="card pharmacist-card">
      <div className="pharmacist-card__photo" role="img" aria-label="Pharmacist photo placeholder">
        <UserRound size={34} strokeWidth={1.6} />
        <span>PHOTO PLACEHOLDER</span>
      </div>
      <div className="pharmacist-card__body">
        <div className="pharmacist-card__head">
          <h3>{pharmacist.name}</h3>
          <span className="badge badge-amber">UNVERIFIED · PLACEHOLDER</span>
        </div>
        <div className="field-list">
          <div className="field-row">
            <span className="field-row__label">Registration Number</span>
            <span className="field-row__value">{pharmacist.registrationNumber}</span>
          </div>
          <div className="field-row">
            <span className="field-row__label">Qualification</span>
            <span className="field-row__value">{pharmacist.qualification}</span>
          </div>
        </div>
        <p className="field-row__note">{pharmacist.note}</p>
      </div>
    </article>
  )
}
