import { useEffect, useState } from 'react'
import { CheckCircle2, Info, Printer, QrCode, TriangleAlert } from 'lucide-react'
import { storeInfo } from '../../data/store'
import { generateQrDataUrl, validatePublicUrl } from '../../utils/qr'
import { useOwnerStore } from '../../utils/ownerStore'

export function CounterQr() {
  const { state, setQrUrl } = useOwnerStore()
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null)
  const [generating, setGenerating] = useState(false)

  const validation = validatePublicUrl(state.qrUrl)

  useEffect(() => {
    let active = true
    if (!validation.valid) {
      setQrDataUrl(null)
      return
    }

    setGenerating(true)
    generateQrDataUrl(state.qrUrl.trim())
      .then((dataUrl) => {
        if (active) setQrDataUrl(dataUrl)
      })
      .catch(() => {
        if (active) setQrDataUrl(null)
      })
      .finally(() => {
        if (active) setGenerating(false)
      })

    return () => {
      active = false
    }
  }, [state.qrUrl, validation.valid])

  return (
    <div className="owner-panel">
      <div className="owner-subhead">
        <div>
          <span className="eyebrow">Printable counter asset</span>
          <h2 className="section-title">Counter QR Standee</h2>
          <p className="section-subtitle">
            Enter the intended public website address for {storeInfo.name}. A real QR code is
            generated from that URL and placed on an A5 printable standee.
          </p>
        </div>
      </div>

      <div className="owner-section-grid">
        <section className="card panel" aria-labelledby="qr-input-heading">
          <div className="owner-card-head">
            <h3 id="qr-input-heading">Website URL</h3>
            <span className="badge badge-neutral">Saved locally</span>
          </div>

          <div className="field">
            <label htmlFor="qr-url">Public website URL</label>
            <input
              id="qr-url"
              className="input"
              type="url"
              value={state.qrUrl}
              onChange={(event) => setQrUrl(event.target.value)}
              placeholder="https://your-public-domain.example"
            />
          </div>

          {state.qrUrl.trim() && !validation.valid && (
            <p className="qr-error" role="alert">
              <TriangleAlert size={17} /> {validation.error}
            </p>
          )}

          {validation.valid && (
            <p className="owner-success" role="status">
              <CheckCircle2 size={17} /> Valid URL — QR code ready to print.
            </p>
          )}

          <div className="placeholder-banner" role="note">
            <Info size={20} />
            <div>
              <strong>Localhost links will not work on another phone</strong>
              <p>
                A QR code only stores the text you enter. An address such as{' '}
                <code>http://localhost:5173</code> points to the phone that scans it, not your
                computer. Deploy the site to a public HTTPS address before printing standees for
                customers.
              </p>
            </div>
          </div>

          <div className="owner-form__actions">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => window.print()}
              disabled={!qrDataUrl}
            >
              <Printer size={16} /> Print A5 standee
            </button>
          </div>
        </section>

        <section className="card panel" aria-labelledby="qr-preview-heading">
          <div className="owner-card-head">
            <h3 id="qr-preview-heading">Live preview</h3>
            <span className="badge badge-mint">A5 portrait · 148 × 210 mm</span>
          </div>

          <div className="qr-preview-shell">
            <div className="qr-standee">
              <div className="qr-standee__top">
                <span className="qr-standee__pill">AKASH MEDICALS · GORAKHPUR</span>
                <h3>Scan to visit our website</h3>
                <p>{storeInfo.address}</p>
              </div>

              <div className="qr-standee__code">
                {qrDataUrl ? (
                  <img src={qrDataUrl} alt="QR code for the entered public website URL" />
                ) : (
                  <div className="qr-standee__placeholder">
                    <QrCode size={56} strokeWidth={1.4} />
                    <span>{generating ? 'Generating QR…' : 'Enter a public URL to generate QR'}</span>
                  </div>
                )}
              </div>

              <div className="qr-standee__bottom">
                <strong>{storeInfo.name}</strong>
                <span>Call {storeInfo.phoneDisplay}</span>
                {validation.valid && <small className="qr-standee__url">{state.qrUrl.trim()}</small>}
                <small>Frontend-only demo standee</small>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
