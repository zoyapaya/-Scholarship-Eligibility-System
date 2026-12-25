export default function Loader({ label = 'Loading…' }) {
  return (
    <div style={{ padding: 40, textAlign: 'center', color: 'var(--c-text-muted)' }}>
      <div className="spinner" />
      <p style={{ marginTop: 12, fontSize: '.9rem' }}>{label}</p>
    </div>
  )
}