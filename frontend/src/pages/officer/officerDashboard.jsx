import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import AppLayout from '../../components/layout/AppLayout.jsx'
import Loader from '../../components/common/Loader.jsx'
import { applicationApi } from '../../api/applicationApi.js'
import { verificationApi } from '../../api/verificationApi.js'

export default function OfficerDashboard() {
  const [appStats, setAppStats] = useState(null)
  const [verStats, setVerStats] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      applicationApi.stats().catch(() => null),
      verificationApi.stats().catch(() => null),
    ]).then(([a, v]) => {
      setAppStats(a)
      setVerStats(v)
    }).finally(() => setLoading(false))
  }, [])

  return (
    <AppLayout>
      <div className="page-header">
        <h1>Officer Dashboard</h1>
        <p>Overview of verifications and applications across the system.</p>
      </div>

      {loading ? <Loader /> : (
        <>
          <h2 style={{ fontSize: '1.1rem', marginBottom: 12 }}>Verifications</h2>
          <div className="stat-grid">
            <div className="stat-card">
              <div className="stat-value">{verStats?.total ?? 0}</div>
              <div className="stat-label">Total documents</div>
            </div>
            <div className="stat-card">
              <div className="stat-value" style={{ color: 'var(--c-warning)' }}>
                {verStats?.pending ?? 0}
              </div>
              <div className="stat-label">Pending review</div>
            </div>
            <div className="stat-card">
              <div className="stat-value" style={{ color: 'var(--c-success)' }}>
                {verStats?.approved ?? 0}
              </div>
              <div className="stat-label">Approved</div>
            </div>
            <div className="stat-card">
              <div className="stat-value" style={{ color: 'var(--c-danger)' }}>
                {verStats?.rejected ?? 0}
              </div>
              <div className="stat-label">Rejected</div>
            </div>
          </div>

          <h2 style={{ fontSize: '1.1rem', margin: '24px 0 12px' }}>Applications</h2>
          <div className="stat-grid">
            <div className="stat-card">
              <div className="stat-value">{appStats?.total ?? 0}</div>
              <div className="stat-label">Total applications</div>
            </div>
            <div className="stat-card">
              <div className="stat-value" style={{ color: 'var(--c-warning)' }}>
                {appStats?.submitted ?? 0}
              </div>
              <div className="stat-label">Submitted</div>
            </div>
            <div className="stat-card">
              <div className="stat-value" style={{ color: 'var(--c-primary)' }}>
                {appStats?.under_review ?? 0}
              </div>
              <div className="stat-label">Under review</div>
            </div>
            <div className="stat-card">
              <div className="stat-value" style={{ color: 'var(--c-success)' }}>
                {appStats?.approved ?? 0}
              </div>
              <div className="stat-label">Approved</div>
            </div>
            <div className="stat-card">
              <div className="stat-value" style={{ color: 'var(--c-danger)' }}>
                {appStats?.rejected ?? 0}
              </div>
              <div className="stat-label">Rejected</div>
            </div>
          </div>

          <h2 style={{ marginTop: 32 }}>Quick actions</h2>
          <div className="feature-grid">
            <Link to="/officer/verifications" className="feature-card" style={{ color: 'inherit' }}>
              <span className="feature-number">01</span>
              <h3>Verification queue</h3>
              <p>
                {verStats?.pending
                  ? `${verStats.pending} document(s) waiting for review.`
                  : 'Nothing pending — all caught up.'}
              </p>
            </Link>
            <Link to="/officer/applications" className="feature-card" style={{ color: 'inherit' }}>
              <span className="feature-number">02</span>
              <h3>Applications</h3>
              <p>
                {appStats?.submitted
                  ? `${appStats.submitted} new application(s) to process.`
                  : 'No new applications.'}
              </p>
            </Link>
          </div>
        </>
      )}
    </AppLayout>
  )
}