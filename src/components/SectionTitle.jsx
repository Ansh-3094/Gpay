export default function SectionTitle({ children, action, onAction }) {
  return (
    <div className="section-title-row">
      <h2>{children}</h2>
      {action && (
        <button className="text-action" onClick={onAction} type="button">
          {action}
        </button>
      )}
    </div>
  )
}
