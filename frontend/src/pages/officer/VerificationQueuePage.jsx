import { useEffect, useState } from 'react'
import { verificationApi } from '../../api/verificationApi.js'
import AppLayout from '../../components/layout/AppLayout.jsx'
import Loader from '../../components/common/Loader.jsx'
import EmptyState from '../../components/common/EmptyState.jsx'

export default function VerificationQueuePage() {
  const [list, setList] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [reason, setReason] = useState({})
  const [busy, setBusy] = useState({})

  const load = () => {
    setLoading(true)
    return verificationApi
      .pending()
      .then(setList)
      .catch(() => setError('Could not load queue.'))
      .finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  const doAction = async (id, fn) => {
    setBusy((b) => ({ ...b, [id]: true }))
    try {
      await fn()
      await load()
    } catch (err) {
      alert(JSON.stringify(err?.response?.data || err.message))
    } finally {
      setBusy((b) => ({ ...b, [id]: false }))
    }
  }

  const approve = (id) => doAction(id, () => verificationApi.approve(id))
  const reject = (id) => {
    const r = reason[id]?.trim()
    if (!r) return alert('Enter a rejection reason first.')
    doAction(id, () => verificationApi.reject(id, r))
  }

  return (
    <AppLayout>
      <div className="page-header">
        <h1>Pending Verifications</h1>
        <p>Review uploaded student documents and approve or reject enrollment.</p>
      </div>

      <div className="stat-grid">
        <div className="stat-card">
          <div className="stat-value">{loading ? '—' : list.length}</div>
          <div className="stat-label">In queue</div>
        </div>
      </div>

      {error && <p className="form-result error">{error}</p>}

      {loading ? (
        <Loader />
      ) : list.length === 0 ? (
        <EmptyState
          icon="✅"
          title="All caught up"
          description="There are no pending verification documents right now."
        />
      ) : (
        list.map((d) => (
          <div key={d.id} className="card" style={{ marginBottom: 14 }}>
            <div className="card-body">
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: 12,
                }}
              >
                <div>
                  <h3 style={{ margin: 0 }}>
                    {d.user_full_name || d.user_username} ·{' '}
                    <span className="badge badge-info">{d.document_type}</span>
                  </h3>
                  <p
                    style={{
                      color: 'var(--text-muted)',
                      margin: '6px 0',
                      fontSize: '.85rem',
                    }}
                  >
                    Username: <strong>{d.user_username}</strong>
                    {d.user_university_id && (
                      <> · University ID: <strong>{d.user_university_id}</strong></>
                    )}
                  </p>
                  <p
                    style={{
                      color: 'var(--text-muted)',
                      margin: '4px 0',
                      fontSize: '.8rem',
                    }}
                  >
                    Submitted {new Date(d.created_at).toLocaleString()}
                  </p>
                  <a
                    className="button button-outline button-sm"
                    href={d.file}
                    target="_blank"
                    rel="noreferrer"
                    style={{ marginTop: 8 }}
                  >
                    📄 Open file ↗
                  </a>
                </div>
                <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                  <button
                    className="button button-primary"
                    disabled={busy[d.id]}
                    onClick={() => approve(d.id)}
                  >
                    {busy[d.id] ? '…' : 'Approve'}
                  </button>
                </div>
              </div>

              <div
                style={{
                  marginTop: 14,
                  display: 'flex',
                  gap: 8,
                  flexWrap: 'wrap',
                }}
              >
                <input
                  placeholder="Rejection reason (if rejecting)"
                  value={reason[d.id] || ''}
                  onChange={(e) =>
                    setReason({ ...reason, [d.id]: e.target.value })
                  }
                  style={{ flex: 1, minWidth: 240 }}
                />
                <button
                  className="button button-quiet"
                  disabled={busy[d.id]}
                  onClick={() => reject(d.id)}
                >
                  Reject
                </button>
              </div>
            </div>
          </div>
        ))
      )}
    </AppLayout>
  )
}