import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { applicationApi } from '../../api/applicationApi.js'
import AppLayout from '../../components/layout/AppLayout.jsx'
import Loader from '../../components/common/Loader.jsx'
import EmptyState from '../../components/common/EmptyState.jsx'

const statusClass = (s) =>
  s === 'APPROVED' ? 'app-badge--success'
  : s === 'REJECTED' ? 'app-badge--danger'
  : s === 'UNDER_REVIEW' ? 'app-badge--info'
  : 'app-badge--warning'

const eligClass = (s) =>
  s === 'ELIGIBLE' ? 'app-badge--success'
  : s === 'NOT_ELIGIBLE' ? 'app-badge--danger'
  : 'app-badge--warning'

export default function MyApplicationsPage() {
  const [apps, setApps] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    applicationApi.mine()
      .then(setApps)
      .catch(() => setApps([]))
      .finally(() => setLoading(false))
  }, [])

  return (
    <AppLayout>
      <section className="app-hero app-hero--sm">
        <span className="app-hero__eyebrow">Applications</span>
        <h1>My Applications</h1>
        <p>All scholarship applications you've submitted.</p>
      </section>

      {loading ? <Loader /> : apps.length === 0 ? (
        <EmptyState
          icon="🎓"
          title="No applications yet"
          description="Browse open scholarships and submit your first application."
          action={<Link className="app-btn app-btn--primary" to="/scholarships">Browse scholarships</Link>}
        />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {apps.map((a) => (
            <div key={a.id} className="app-card">
              <div className="app-card__body">
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, marginBottom: 16 }}>
                  <div>
                    <h3 style={{ fontSize: 18, marginBottom: 4 }}>{a.scholarship_title}</h3>
                    <p style={{ fontSize: 13, color: 'var(--app-text-muted)' }}>
                      Submitted {new Date(a.submitted_at).toLocaleString()}
                    </p>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6, alignItems: 'flex-end' }}>
                    <span className={`app-badge ${statusClass(a.status)}`}>{a.status}</span>
                    <span className={`app-badge ${eligClass(a.eligibility_status)}`}>
                      {a.eligibility_status}
                    </span>
                  </div>
                </div>

                <details style={{ borderTop: '1px solid var(--app-border)', paddingTop: 16 }}>
                  <summary
                    style={{
                      cursor: 'pointer',
                      fontWeight: 600,
                      fontSize: 14,
                      color: 'var(--app-navy)',
                      padding: '4px 0',
                      userSelect: 'none',
                    }}
                  >
                    Eligibility breakdown
                  </summary>
                  <ul style={{ margin: '12px 0 0', paddingLeft: 20, fontSize: 14, lineHeight: 1.7 }}>
                    {(a.eligibility_results?.results || []).map((r) => (
                      <li
                        key={r.field_key}
                        style={{
                          color: r.passed ? 'var(--app-success)' : 'var(--app-danger)',
                          marginBottom: 6,
                        }}
                      >
                        {r.passed ? '✓' : '✗'} {r.label} — {String(r.actual_value ?? '—')}
                        {!r.passed && r.reason ? ` · ${r.reason}` : ''}
                      </li>
                    ))}
                  </ul>
                </details>
              </div>
            </div>
          ))}
        </div>
      )}
    </AppLayout>
  )
}