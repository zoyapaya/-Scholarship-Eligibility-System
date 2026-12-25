export default function EmptyState({ icon = '📭', title, description, action }) {
  return (
    <div className="empty-state">
      <div style={{ fontSize: '2.5rem', marginBottom: 12 }}>{icon}</div>
      <h3 style={{ margin: '0 0 6px', color: 'var(--c-text)' }}>{title}</h3>
      {description && <p style={{ margin: '0 0 16px' }}>{description}</p>}
      {action}
    </div>
  )
}