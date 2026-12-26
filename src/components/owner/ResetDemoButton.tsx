import { useState } from 'react'
import { RotateCcw, TriangleAlert } from 'lucide-react'
import { useOwnerStore } from '../../utils/ownerStore'

export function ResetDemoButton() {
  const { resetDemoData } = useOwnerStore()
  const [confirming, setConfirming] = useState(false)

  if (!confirming) {
    return (
      <button
        type="button"
        className="btn btn-glass btn--small"
        onClick={() => setConfirming(true)}
      >
        <RotateCcw size={15} /> Reset Demo Data
      </button>
    )
  }

  return (
    <div className="reset-confirm" role="alertdialog" aria-label="Confirm demo data reset">
      <TriangleAlert size={18} />
      <span>Reset all local demo changes?</span>
      <button
        type="button"
        className="btn btn-danger btn--small"
        onClick={() => {
          resetDemoData()
          setConfirming(false)
        }}
      >
        Yes, reset
      </button>
      <button
        type="button"
        className="btn btn-glass btn--small"
        onClick={() => setConfirming(false)}
      >
        Cancel
      </button>
    </div>
  )
}
