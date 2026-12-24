import { Check, X } from 'lucide-react'
import { useApp } from '../hooks/useApp'

export default function Toast() {
  const { toast, showToast } = useApp()

  if (!toast) return null

  return (
    <div aria-live="polite" className="toast-message" role="status">
      <Check size={17} />
      <span>{toast}</span>
      <button aria-label="Dismiss notification" onClick={() => showToast('')} type="button">
        <X size={15} />
      </button>
    </div>
  )
}
