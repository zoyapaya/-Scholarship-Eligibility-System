import { useEffect, useState } from 'react'
import { verificationApi } from '../../api/verificationApi.js'
import AppLayout from '../../components/layout/AppLayout.jsx'
import Loader from '../../components/common/Loader.jsx'
import EmptyState from '../../components/common/EmptyState.jsx'
import { useAuth } from '../../context/AuthContext.jsx'

const DOC_TYPES = [
  ['STUDENT_ID', 'Student ID'],
  ['ENROLLMENT_LETTER', 'Enrollment Letter'],
  ['TRANSCRIPT', 'Transcript'],
  ['OTHER', 'Other'],
]

const statusClass = (s) =>
  s === 'APPROVED' ? 'app-badge--success'
  : s === 'REJECTED' ? 'app-badge--danger'
  : 'app-badge--warning'

export default function ProfilePage() {
  const { user, refreshUser } = useAuth()
  const [mine, setMine] = useState([])
  const [docType, setDocType] = useState('STUDENT_ID')
  const [file, setFile] = useState(null)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [loading, setLoading] = useState(true)

  const load = () =>
    verificationApi
      .mine()
      .then(setMine)
      .catch(() => setMine([]))
      .finally(() => setLoading(false))

  useEffect(() => { load() }, [])

  const hasPending = mine.some((d) => d.status === 'PENDING')
  const canUpload = !user.is_university_verified && !hasPending

  const submit = async (e) => {
    e.preventDefault()
    if (!file) return
    setBusy(true)
    setError('')
    try {
      await verificationApi.submit({ document_type: docType, file })
      setFile(null)
      e.target.reset()
      await load()
      await refreshUser()
    } catch (err) {
      const d = err?.response?.data
      setError(
        typeof d === 'string' ? d
        : d?.detail ? d.detail
        : JSON.stringify(d)
      )
    } finally {
      setBusy(false)
    }
  }

  return (
    <AppLayout>
      <section className="app-hero app-hero--sm">
        <span className="app-hero__eyebrow">Account</span>
        <h1>My Profile</h1>
        <p>Manage your account and university enrollment verification.</p>
      </section>

      {/* Account summary */}
      <div className="app-card" style={{ marginBottom: 20 }}>
        <div className="app-card__header">
          <h3>Account</h3>
          <span className={`app-badge ${user.is_university_verified ? 'app-badge--success' : 'app-badge--warning'}`}>
            {user.is_university_verified ? '✓ Verified' : '… Pending'}
          </span>
        </div>
        <div className="app-card__body">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 20 }}>
            {[
              { label: 'Username', value: user.username },
              { label: 'Email', value: user.email },
              { label: 'University ID', value: user.university_id || '—' },
            ].map(({ label, value }) => (
              <div key={label}>
                <div style={{ fontSize: 12, color: 'var(--app-text-muted)', textTransform: 'uppercase', letterSpacing: '.05em', fontWeight: 600, marginBottom: 4 }}>
                  {label}
                </div>
                <div style={{ fontWeight: 600, color: 'var(--app-navy)' }}>{value}</div>
              </div>
            ))}
            <div>
              <div style={{ fontSize: 12, color: 'var(--app-text-muted)', textTransform: 'uppercase', letterSpacing: '.05em', fontWeight: 600, marginBottom: 4 }}>
                Verification
              </div>
              <span className={`app-badge ${user.is_university_verified ? 'app-badge--success' : 'app-badge--warning'}`}>
                {user.is_university_verified ? '✓ Verified' : '… Pending'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Contextual banner */}
      <div
        className="app-card"
        style={{
          marginBottom: 20,
          borderLeft: `4px solid ${
            user.is_university_verified ? 'var(--app-success)'
            : hasPending ? 'var(--app-warning)'
            : 'var(--app-info)'
          }`,
        }}
      >
        <div className="app-card__body" style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div
            className="app-stat__icon"
            style={{
              width: 52, height: 52, fontSize: 22,
              background: user.is_university_verified ? 'var(--app-success-bg)'
                : hasPending ? 'var(--app-warning-bg)'
                : 'var(--app-info-bg)',
              color: user.is_university_verified ? 'var(--app-success)'
                : hasPending ? 'var(--app-warning)'
                : 'var(--app-info)',
            }}
          >
            {user.is_university_verified ? '✓' : hasPending ? '…' : '!'}
          </div>
          <div style={{ flex: 1 }}>
            <strong style={{ fontSize: 15, color: 'var(--app-navy)' }}>
              {user.is_university_verified
                ? 'Your enrollment is verified.'
                : hasPending
                ? 'A document is awaiting review.'
                : 'Your account is not yet verified.'}
            </strong>
            <p style={{ margin: '4px 0 0', fontSize: 13.5, color: 'var(--app-text-muted)' }}>
              {user.is_university_verified
                ? 'You can now apply for scholarships.'
                : hasPending
                ? 'An officer will review it soon. You cannot upload another document until the current one is reviewed.'
                : 'Upload a university document below to start the verification process.'}
            </p>
          </div>
        </div>
      </div>

      {/* Upload form */}
      <div className="app-card" style={{ marginBottom: 20 }}>
        <div className="app-card__header">
          <h3>Submit verification document</h3>
          {user.is_university_verified && <span className="app-badge app-badge--success">Already verified</span>}
          {!user.is_university_verified && hasPending && <span className="app-badge app-badge--warning">Awaiting review</span>}
          {!user.is_university_verified && !hasPending && <span className="app-badge app-badge--info">Action needed</span>}
        </div>
        <form className="app-card__body" onSubmit={submit} encType="multipart/form-data">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }} className="app-grid-2">
            <div className="app-field">
              <label className="app-field__label" htmlFor="docType">Document type</label>
              <select
                id="docType"
                className="app-select"
                value={docType}
                onChange={(e) => setDocType(e.target.value)}
                disabled={!canUpload}
              >
                {DOC_TYPES.map(([v, l]) => (
                  <option key={v} value={v}>{l}</option>
                ))}
              </select>
            </div>
            <div className="app-field">
              <label className="app-field__label" htmlFor="docFile">File</label>
              <input
                id="docFile"
                type="file"
                accept="image/*,application/pdf"
                onChange={(e) => setFile(e.target.files[0])}
                disabled={!canUpload}
                className="app-input"
                style={{ padding: '8px 10px' }}
              />
            </div>
          </div>

          {user.is_university_verified && (
            <p style={{ margin: '16px 0 0', padding: 12, background: 'var(--app-success-bg)', color: 'var(--app-success)', borderRadius: 8, fontSize: 13.5 }}>
              ✓ Your enrollment is already verified. You don't need to upload anything else.
            </p>
          )}
          {!user.is_university_verified && hasPending && (
            <p style={{ margin: '16px 0 0', padding: 12, background: 'var(--app-warning-bg)', color: '#92400e', borderRadius: 8, fontSize: 13.5 }}>
              ⏳ You already have a document awaiting review. Please wait for the officer to review it before uploading another one.
            </p>
          )}
          {!user.is_university_verified && !hasPending && (
            <p style={{ margin: '16px 0 0', padding: 12, background: 'var(--app-info-bg)', color: 'var(--app-info)', borderRadius: 8, fontSize: 13.5 }}>
              📤 Choose a document type, pick a file, then click Upload.
            </p>
          )}

          {error && (
            <p style={{ margin: '12px 0 0', padding: 12, background: 'var(--app-danger-bg)', color: 'var(--app-danger)', borderRadius: 8, fontSize: 13.5 }}>
              {error}
            </p>
          )}

          <div style={{ marginTop: 20 }}>
            <button className="app-btn app-btn--primary" disabled={!canUpload || busy}>
              {busy ? 'Uploading…' : 'Upload'}
            </button>
          </div>
        </form>
      </div>

      {/* Submission history */}
      <div className="app-card">
        <div className="app-card__header">
          <h3>Submission history</h3>
          <span className="app-badge app-badge--neutral">{mine.length} total</span>
        </div>
        <div className="app-card__body" style={{ padding: loading || mine.length === 0 ? 24 : 0 }}>
          {loading ? (
            <Loader />
          ) : mine.length === 0 ? (
            <EmptyState
              icon="📄"
              title="No submissions yet"
              description="Upload your first verification document above."
            />
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--app-border)' }}>
                    {['Type', 'Status', 'Submitted', 'Reason'].map((h) => (
                      <th
                        key={h}
                        style={{
                          textAlign: 'left',
                          padding: '12px 20px',
                          fontSize: 12,
                          color: 'var(--app-text-muted)',
                          textTransform: 'uppercase',
                          letterSpacing: '.05em',
                          fontWeight: 600,
                        }}
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {mine.map((d) => (
                    <tr key={d.id} style={{ borderBottom: '1px solid var(--app-border)' }}>
                      <td style={{ padding: '14px 20px' }}>{d.document_type}</td>
                      <td style={{ padding: '14px 20px' }}>
                        <span className={`app-badge ${statusClass(d.status)}`}>{d.status}</span>
                      </td>
                      <td style={{ padding: '14px 20px' }}>{new Date(d.created_at).toLocaleString()}</td>
                      <td style={{ padding: '14px 20px', color: 'var(--app-text-muted)', fontSize: 13 }}>
                        {d.rejection_reason || '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  )
}