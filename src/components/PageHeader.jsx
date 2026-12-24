import { ArrowLeft } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export default function PageHeader({ title, backTo, children }) {
  const navigate = useNavigate()

  return (
    <header className="page-header">
      <button
        aria-label="Go back"
        className="icon-button"
        onClick={() => (backTo ? navigate(backTo) : navigate(-1))}
        type="button"
      >
        <ArrowLeft size={21} />
      </button>
      <h1>{title}</h1>
      <div className="page-header-actions">{children}</div>
    </header>
  )
}
