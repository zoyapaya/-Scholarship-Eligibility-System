import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import AppLayout from '../../components/layout/AppLayout.jsx'
import Loader from '../../components/common/Loader.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import { applicationApi } from '../../api/applicationApi.js'
import { verificationApi } from '../../api/verificationApi.js'

// Campus background — swap with your own photo in src/assets/ if desired
const HERO_IMAGE =
  'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1600&q=80'

export default function StudentDashboard() {
  const { user } = useAuth()
  const [apps, setApps] = useState([])
  const [docs, setDocs] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      applicationApi.mine().catch(() => []),
      verificationApi.mine().catch(() => []),
    ]).then(([a, d]) => {
      setApps(a)
      setDocs(d)
    }).finally(() => setLoading(false))
  }, [])

  const eligible = apps.filter((a) => a.eligibility_status === 'ELIGIBLE').length
  const approved = apps.filter((a) => a.status === 'APPROVED').length
  const pendingDocs = docs.filter((d) => d.status === 'PENDING').length

  return (
    <AppLayout>
      {/* HERO — image background */}
      <section
        className="app-hero app-hero--image"
        style={{ '--app-hero-image': `url(${HERO_IMAGE})` }}
      >
        <span className="app-hero__eyebrow">Student Dashboard</span>
        <h1>Welcome back, {user.first_name || user.username}</h1>
        <p>Track your verification and scholarship progress at a glance.</p>
      </section>

      {/* Verification banner */}
      <div
        className="app-card"
        style={{
          marginBottom: 24,
          borderLeft: `4px solid ${
            user.is_university_verified ? 'var(--app-success)' : 'var(--app-warning)'
          }`,
        }}
      >
        <div className="app-card__body" style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div
            className="app-stat__icon"
            style={{
              width: 52, height: 52, fontSize: 22,
              background: user.is_university_verified ? 'var(--app-success-bg)' : 'var(--app-warning-bg)',
              color: user.is_university_verified ? 'var(--app-success)' : 'var(--app-warning)',
            }}
          >
            {user.is_university_verified ? '✓' : '…'}
          </div>
          <div style={{ flex: 1 }}>
            <strong style={{ fontSize: 15, color: 'var(--app-navy)' }}>
              {user.is_university_verified
                ? 'Your university enrollment is verified.'
                : 'Your university verification is pending.'}
            </strong>
            <p style={{ margin: '4px 0 0', fontSize: 13.5, color: 'var(--app-text-muted)' }}>
              University ID: {user.university_id || '—'}
            </p>
          </div>
          {!user.is_university_verified && (
            <Link className="app-btn app-btn--primary" to="/student/profile">
              Upload documents
            </Link>
          )}
        </div>
      </div>

      {/* Stats */}
      {loading ? <Loader /> : (
        <div className="app-stats">
          <div className="app-stat">
            <div className="app-stat__icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
            </div>
            <div>
              <div className="app-stat__value">{apps.length}</div>
              <div className="app-stat__label">Total applications</div>
            </div>
          </div>
          <div className="app-stat">
            <div className="app-stat__icon" style={{ background: 'var(--app-success-bg)', color: 'var(--app-success)' }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
            </div>
            <div>
              <div className="app-stat__value" style={{ color: 'var(--app-success)' }}>{eligible}</div>
              <div className="app-stat__label">Eligible applications</div>
            </div>
          </div>
          <div className="app-stat">
            <div className="app-stat__icon" style={{ background: 'var(--app-info-bg)', color: 'var(--app-info)' }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="6"/><path d="m9 13-2 9 5-3 5 3-2-9"/></svg>
            </div>
            <div>
              <div className="app-stat__value" style={{ color: 'var(--app-info)' }}>{approved}</div>
              <div className="app-stat__label">Approved</div>
            </div>
          </div>
          <div className="app-stat">
            <div className="app-stat__icon" style={{ background: 'var(--app-warning-bg)', color: 'var(--app-warning)' }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            </div>
            <div>
              <div className="app-stat__value" style={{ color: 'var(--app-warning)' }}>{pendingDocs}</div>
              <div className="app-stat__label">Verification pending</div>
            </div>
          </div>
        </div>
      )}

      {/* Quick actions */}
      <h2 style={{ marginTop: 40, marginBottom: 16, fontSize: 22 }}>Quick actions</h2>
      <div className="app-grid-3">
        <Link to="/scholarships" className="app-card app-card--hover" style={{ padding: 28, textDecoration: 'none' }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--app-gold)', letterSpacing: '.1em', marginBottom: 12 }}>01</div>
          <h3 style={{ fontSize: 17, marginBottom: 8, fontFamily: 'var(--app-font-body)', fontWeight: 700 }}>Browse scholarships</h3>
          <p style={{ color: 'var(--app-text-muted)', fontSize: 14, lineHeight: 1.6 }}>See every published opportunity open for applications.</p>
          <div style={{ marginTop: 16, color: 'var(--app-navy)', fontSize: 13, fontWeight: 600 }}>Explore →</div>
        </Link>
        <Link to="/student/applications" className="app-card app-card--hover" style={{ padding: 28, textDecoration: 'none' }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--app-gold)', letterSpacing: '.1em', marginBottom: 12 }}>02</div>
          <h3 style={{ fontSize: 17, marginBottom: 8, fontFamily: 'var(--app-font-body)', fontWeight: 700 }}>My applications</h3>
          <p style={{ color: 'var(--app-text-muted)', fontSize: 14, lineHeight: 1.6 }}>Check eligibility results and application status.</p>
          <div style={{ marginTop: 16, color: 'var(--app-navy)', fontSize: 13, fontWeight: 600 }}>View →</div>
        </Link>
        <Link to="/student/profile" className="app-card app-card--hover" style={{ padding: 28, textDecoration: 'none' }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--app-gold)', letterSpacing: '.1em', marginBottom: 12 }}>03</div>
          <h3 style={{ fontSize: 17, marginBottom: 8, fontFamily: 'var(--app-font-body)', fontWeight: 700 }}>Verification</h3>
          <p style={{ color: 'var(--app-text-muted)', fontSize: 14, lineHeight: 1.6 }}>Upload enrollment documents and track verification.</p>
          <div style={{ marginTop: 16, color: 'var(--app-navy)', fontSize: 13, fontWeight: 600 }}>Manage →</div>
        </Link>
      </div>
    </AppLayout>
  )
}