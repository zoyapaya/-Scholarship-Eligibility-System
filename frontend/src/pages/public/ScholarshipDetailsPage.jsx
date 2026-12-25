import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { scholarshipApi } from '../../api/scholarshipApi.js'
import AppLayout from '../../components/layout/AppLayout.jsx'
import Loader from '../../components/common/Loader.jsx'
import { useAuth } from '../../context/AuthContext.jsx'

export default function ScholarshipDetailsPage() {
  const { id } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [s, setS] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    scholarshipApi
      .getPublic(id)
      .then(setS)
      .catch(() => setError('Scholarship not found.'))
  }, [id])

  const apply = () => {
    if (!user) return navigate('/login')
    if (user.role !== 'STUDENT') return alert('Only students can apply.')
    if (!user.is_university_verified) {
      return alert(
        'Your university enrollment must be verified before applying. Please go to your profile to upload a verification document.'
      )
    }
    navigate(`/student/apply/${s.id}`)
  }

  if (error) {
    return (
      <AppLayout>
        <p className="form-result error">{error}</p>
        <Link className="button button-outline" to="/scholarships">
          Back to list
        </Link>
      </AppLayout>
    )
  }

  if (!s) {
    return (
      <AppLayout>
        <Loader />
      </AppLayout>
    )
  }

  return (
    <AppLayout>
      <div className="page-header">
        <h1>{s.title}</h1>
        <p>{s.description}</p>
      </div>

      <div className="card" style={{ marginBottom: 20 }}>
        <div className="card-body">
          <div className="stat-grid" style={{ marginBottom: 0 }}>
            <div className="stat-card">
              <div className="stat-value">{s.amount}</div>
              <div className="stat-label">Award amount ({s.currency})</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{s.number_of_awards}</div>
              <div className="stat-label">Awards available</div>
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: 16,
              marginTop: 24,
            }}
          >
            <div>
              <div className="stat-label">Opens</div>
              <div style={{ fontWeight: 600 }}>
                {new Date(s.application_start).toLocaleString()}
              </div>
            </div>
            <div>
              <div className="stat-label">Closes</div>
              <div style={{ fontWeight: 600 }}>
                {new Date(s.application_end).toLocaleString()}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="card" style={{ marginBottom: 20 }}>
        <div className="card-header">
          <h3 style={{ margin: 0 }}>Eligibility criteria</h3>
          <span className="badge badge-muted">
            {s.eligibility_criteria.length} required
          </span>
        </div>
        <div className="card-body">
          {s.eligibility_criteria.length === 0 ? (
            <p style={{ color: 'var(--text-muted)', margin: 0 }}>
              No criteria specified — anyone can apply.
            </p>
          ) : (
            <ul style={{ paddingInlineStart: 20, margin: 0 }}>
              {s.eligibility_criteria.map((c) => (
                <li key={c.id} style={{ marginBottom: 8 }}>
                  <strong>{c.label}</strong>
                  {c.description && (
                    <span style={{ color: 'var(--text-muted)' }}> — {c.description}</span>
                  )}
                  {c.is_mandatory && (
                    <span className="badge badge-warning" style={{ marginInlineStart: 8 }}>
                      Required
                    </span>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          gap: 12,
          flexWrap: 'wrap',
          alignItems: 'center',
        }}
      >
        <button className="button button-primary button-large" onClick={apply}>
          Apply for this scholarship
        </button>
        <Link className="button button-quiet" to="/scholarships">
          Back to list
        </Link>
      </div>
    </AppLayout>
  )
}