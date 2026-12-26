import { useState } from 'react'
import type { FormEvent } from 'react'
import { CheckCircle2, Plus, RotateCcw, ShieldAlert, Trash2 } from 'lucide-react'
import { defaultRegistration } from '../../data/store'
import type { PharmacistProfile, PharmacyRegistration } from '../../data/types'
import { useOwnerStore } from '../../utils/ownerStore'

export function DetailsEditor() {
  const { state, saveRegistration } = useOwnerStore()
  const [draft, setDraft] = useState<PharmacyRegistration>(() => ({
    ...state.registration,
    pharmacists: state.registration.pharmacists.map((item) => ({ ...item })),
  }))
  const [notice, setNotice] = useState<string | null>(null)

  const updateField = (key: keyof Omit<PharmacyRegistration, 'pharmacists'>, value: string) => {
    setDraft((prev) => ({ ...prev, [key]: value }))
  }

  const updatePharmacist = (
    id: string,
    key: keyof Omit<PharmacistProfile, 'id' | 'status' | 'photoPlaceholder' | 'note'>,
    value: string,
  ) => {
    setDraft((prev) => ({
      ...prev,
      pharmacists: prev.pharmacists.map((item) =>
        item.id === id ? { ...item, [key]: value } : item,
      ),
    }))
  }

  const addPharmacist = () => {
    setDraft((prev) => ({
      ...prev,
      pharmacists: [
        ...prev.pharmacists,
        {
          id: `pharmacist-${Date.now()}`,
          status: 'placeholder',
          name: 'Registered Pharmacist — placeholder',
          registrationNumber: 'Not verified — placeholder',
          qualification: 'Not verified — placeholder',
          photoPlaceholder: true,
          note: 'Name, registration number and photograph are unverified placeholders.',
        },
      ],
    }))
  }

  const removePharmacist = (id: string) => {
    setDraft((prev) => ({
      ...prev,
      pharmacists: prev.pharmacists.filter((item) => item.id !== id),
    }))
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    saveRegistration(draft)
    setDraft((prev) => ({
      ...prev,
      pharmacists: prev.pharmacists.map((item) => ({ ...item })),
    }))
    setNotice('Demo placeholders saved. All fields remain clearly labelled unverified placeholders.')
  }

  return (
    <div className="owner-panel">
      <div className="owner-subhead">
        <div>
          <span className="eyebrow">Registration</span>
          <h2 className="section-title">Pharmacy Details Editor</h2>
          <p className="section-subtitle">
            Update the demo entries shown on the public Pharmacy Details page. Saved values are
            always labelled as unverified placeholders.
          </p>
        </div>
      </div>

      <div className="placeholder-banner" role="note">
        <ShieldAlert size={20} />
        <div>
          <strong>Unverified placeholders only</strong>
          <p>
            Entering text here does not verify any drug licence or pharmacist registration. Do not
            publish this site with placeholder credentials — replace them with verified documents
            and actual pharmacist photographs before public use.
          </p>
        </div>
      </div>

      {notice && (
        <div className="owner-success" role="status">
          <CheckCircle2 size={18} /> {notice}
        </div>
      )}

      <form className="owner-form-panel card panel" onSubmit={handleSubmit}>
        <div className="owner-card-head">
          <h3>Drug licence — Form 20 &amp; Form 21 placeholders</h3>
          <span className="badge badge-amber">PLACEHOLDER · UNVERIFIED</span>
        </div>

        <div className="grid-2">
          <div className="field">
            <label htmlFor="reg-firm">Firm name</label>
            <input
              id="reg-firm"
              className="input"
              value={draft.firmName}
              onChange={(event) => updateField('firmName', event.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="reg-holder">Licence holder</label>
            <input
              id="reg-holder"
              className="input"
              value={draft.licenceHolder}
              onChange={(event) => updateField('licenceHolder', event.target.value)}
            />
          </div>
        </div>

        <div className="grid-2">
          <div className="field">
            <label htmlFor="reg-20">Form 20 licence number</label>
            <input
              id="reg-20"
              className="input"
              value={draft.form20Number}
              onChange={(event) => updateField('form20Number', event.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="reg-21">Form 21 licence number</label>
            <input
              id="reg-21"
              className="input"
              value={draft.form21Number}
              onChange={(event) => updateField('form21Number', event.target.value)}
            />
          </div>
        </div>

        <div className="grid-2">
          <div className="field">
            <label htmlFor="reg-20-val">Form 20 validity</label>
            <input
              id="reg-20-val"
              className="input"
              value={draft.form20Validity}
              onChange={(event) => updateField('form20Validity', event.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="reg-21-val">Form 21 validity</label>
            <input
              id="reg-21-val"
              className="input"
              value={draft.form21Validity}
              onChange={(event) => updateField('form21Validity', event.target.value)}
            />
          </div>
        </div>

        <div className="field">
          <label htmlFor="reg-premises">Licensed premises</label>
          <input
            id="reg-premises"
            className="input"
            value={draft.licensedPremises}
            onChange={(event) => updateField('licensedPremises', event.target.value)}
          />
        </div>

        <div className="owner-card-head owner-card-head--spaced">
          <h3>Pharmacist card placeholders ({draft.pharmacists.length})</h3>
          <button type="button" className="btn btn-outline btn--small" onClick={addPharmacist}>
            <Plus size={15} /> Add placeholder
          </button>
        </div>

        {draft.pharmacists.length === 0 ? (
          <p className="notice-muted">No pharmacist placeholder cards. Add one to see the layout.</p>
        ) : (
          <div className="owner-pharmacist-grid">
            {draft.pharmacists.map((pharmacist, index) => (
              <div className="owner-pharmacist-editor" key={pharmacist.id}>
                <div className="owner-card-head">
                  <strong>Pharmacist {index + 1}</strong>
                  <button
                    type="button"
                    className="link-button"
                    onClick={() => removePharmacist(pharmacist.id)}
                  >
                    <Trash2 size={14} /> Remove
                  </button>
                </div>
                <div className="field">
                  <label htmlFor={`ph-name-${pharmacist.id}`}>Name</label>
                  <input
                    id={`ph-name-${pharmacist.id}`}
                    className="input"
                    value={pharmacist.name}
                    onChange={(event) =>
                      updatePharmacist(pharmacist.id, 'name', event.target.value)
                    }
                  />
                </div>
                <div className="field">
                  <label htmlFor={`ph-reg-${pharmacist.id}`}>Registration number</label>
                  <input
                    id={`ph-reg-${pharmacist.id}`}
                    className="input"
                    value={pharmacist.registrationNumber}
                    onChange={(event) =>
                      updatePharmacist(pharmacist.id, 'registrationNumber', event.target.value)
                    }
                  />
                </div>
                <div className="field">
                  <label htmlFor={`ph-qual-${pharmacist.id}`}>Qualification</label>
                  <input
                    id={`ph-qual-${pharmacist.id}`}
                    className="input"
                    value={pharmacist.qualification}
                    onChange={(event) =>
                      updatePharmacist(pharmacist.id, 'qualification', event.target.value)
                    }
                  />
                </div>
                <span className="notice-muted">
                  Photograph remains a labelled placeholder; upload is not part of this demo.
                </span>
              </div>
            ))}
          </div>
        )}

        <div className="owner-form__actions">
          <button className="btn btn-primary" type="submit">
            Save demo placeholders
          </button>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => {
              setDraft({
                ...defaultRegistration,
                pharmacists: defaultRegistration.pharmacists.map((item) => ({ ...item })),
              })
              setNotice(null)
            }}
          >
            <RotateCcw size={15} /> Restore original placeholders
          </button>
        </div>
      </form>
    </div>
  )
}
