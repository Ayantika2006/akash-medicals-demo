import { Clock, History, RotateCcw, Upload } from 'lucide-react'
import { formatStoredDate, useOwnerStore } from '../../utils/ownerStore'
import type { UploadSource } from '../../data/types'

const sourceLabels: Record<UploadSource, string> = {
  manual: 'Manual edit',
  csv: 'CSV import',
  xlsx: 'Excel import',
  reset: 'Demo reset',
}

export function UploadHistory() {
  const { state } = useOwnerStore()

  return (
    <div className="owner-panel">
      <div className="owner-subhead">
        <div>
          <span className="eyebrow">Audit trail</span>
          <h2 className="section-title">Upload History</h2>
          <p className="section-subtitle">
            {state.uploadHistory.length} local demo {state.uploadHistory.length === 1 ? 'entry' : 'entries'}
            {' · '}Last stock update:{' '}
            <strong>
              {state.lastStockUpdate ? formatStoredDate(state.lastStockUpdate) : 'Not yet updated'}
            </strong>
            .
          </p>
        </div>
      </div>

      <div className="card panel">
        {state.uploadHistory.length === 0 ? (
          <div className="empty-state">
            <History size={36} />
            <h3>No demo updates yet</h3>
            <p>
              Add, edit, delete or import a medicine and the change will be recorded here with the
              current date and the demo owner name.
            </p>
          </div>
        ) : (
          <div className="owner-history-list">
            {state.uploadHistory.map((record) => (
              <div className="owner-history-row" key={record.id}>
                <span className="owner-history-row__icon">
                  <Upload size={18} />
                </span>
                <div className="owner-history-row__main">
                  <strong>{sourceLabels[record.source]}</strong>
                  <small>
                    {record.rows} {record.rows === 1 ? 'row' : 'rows'} · by {record.ownerName} ·{' '}
                    {record.id}
                  </small>
                </div>
                <span className="owner-history-row__date">
                  <Clock size={15} /> {formatStoredDate(record.date)}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="card owner-notice">
        <RotateCcw size={22} />
        <div>
          <strong>Stored only in this browser</strong>
          <p>
            Use Reset Demo Data in the dashboard bar to clear local changes, upload history and the
            counter QR URL back to the seeded sample state.
          </p>
        </div>
      </div>
    </div>
  )
}
