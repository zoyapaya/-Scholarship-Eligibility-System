import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import AppLayout from '../../components/layout/AppLayout.jsx'
import Loader from '../../components/common/Loader.jsx'
import { scholarshipApi } from '../../api/scholarshipApi.js'
import { verificationApi } from '../../api/verificationApi.js'
import { applicationApi } from '../../api/applicationApi.js'

export default function AdminDashboard() {
  const [stats, setStats] = useState(null)

  useEffect(() => {
    Promise.all([
      scholarshipApi.listManage().catch(() => []),
      verificationApi.pending().catch(() => []),
      applicationApi.reviewList({ status: 'SUBMITTED' }).catch(() => []),
    ]).then(([sch, verif, apps]) => {
      setStats({
        scholarships: sch.length,
        published: sch.filter((s) => s.status === 'PUBLISHED').length,
        pendingVerifications: verif.length,
        submittedApplications: apps.length,
      })
    })
  }, [])

  return (
    <AppLayout>
      <div className="page-header">
        <h1>Admin Dashboard</h1>
        <p>High-level overview of the scholarship system.</p>
      </div>

      {!stats ? <Loader /> : (
        <>
          <div className="stat-grid">
            <div className="stat-card">
              <div className="stat-value">{stats.scholarships}</div>
              <div className="stat-label">Total scholarships</div>
            </div>
            <div className="stat-card">
              <div className="stat-value" style={{ color: 'var(--c-success)' }}>{stats.published}</div>
              <div className="stat-label">Published</div>
            </div>
            <div className="stat-card">
              <div className="stat-value" style={{ color: 'var(--c-warning)' }}>{stats.pendingVerifications}</div>
              <div className="stat-label">Pending verifications</div>
            </div>
            <div className="stat-card">
              <div className="stat-value" style={{ color: 'var(--c-primary)' }}>{stats.submittedApplications}</div>
              <div className="stat-label">Submitted applications</div>
            </div>
          </div>

          <h2 style={{ marginTop: 32 }}>Manage</h2>
          <div className="feature-grid">
            <Link to="/admin/scholarships" className="feature-card" style={{ color: 'inherit' }}>
              <span className="feature-number">01</span>
              <h3>Scholarships</h3>
              <p>Create, edit, publish, or close scholarship opportunities.</p>
            </Link>
            <Link to="/officer/verifications" className="feature-card" style={{ color: 'inherit' }}>
              <span className="feature-number">02</span>
              <h3>Verification queue</h3>
              <p>Review documents uploaded by students.</p>
            </Link>
            <Link to="/committee/review" className="feature-card" style={{ color: 'inherit' }}>
              <span className="feature-number">03</span>
              <h3>Application review</h3>
              <p>Approve or reject submitted applications.</p>
            </Link>
            <a
              href="http://127.0.0.1:8000/admin/"
              target="_blank"
              rel="noreferrer"
              className="feature-card"
              style={{ color: 'inherit' }}
            >
              <span className="feature-number">04</span>
              <h3>Django admin ↗</h3>
              <p>Advanced model management and audit logs.</p>
            </a>
          </div>
        </>
      )}
    </AppLayout>
  )
}