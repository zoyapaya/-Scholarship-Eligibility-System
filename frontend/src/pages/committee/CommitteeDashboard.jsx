import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import AppLayout from '../../components/layout/AppLayout.jsx'
import Loader from '../../components/common/Loader.jsx'
import { applicationApi } from '../../api/applicationApi.js'

export default function CommitteeDashboard() {
  const { t } = useTranslation()
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    applicationApi
      .stats()
      .then(setStats)
      .catch(() => setStats(null))
      .finally(() => setLoading(false))
  }, [])

  const awaiting = (stats?.submitted || 0) + (stats?.under_review || 0)

  return (
    <AppLayout>
      <div className="page-header">
        <h1>{t('committee.dashboardTitle')}</h1>
        <p>{t('committee.dashboardSubtitle')}</p>
      </div>

      {loading ? (
        <Loader />
      ) : (
        <>
          <div className="stat-grid">
            <div className="stat-card">
              <div className="stat-value">{stats?.total ?? 0}</div>
              <div className="stat-label">{t('common.total')}</div>
            </div>
            <div className="stat-card">
              <div className="stat-value" style={{ color: 'var(--amber-600)' }}>
                {stats?.submitted ?? 0}
              </div>
              <div className="stat-label">{t('status.SUBMITTED')}</div>
            </div>
            <div className="stat-card">
              <div className="stat-value" style={{ color: 'var(--blue-600)' }}>
                {stats?.under_review ?? 0}
              </div>
              <div className="stat-label">{t('status.UNDER_REVIEW')}</div>
            </div>
            <div className="stat-card">
              <div className="stat-value" style={{ color: 'var(--emerald-600)' }}>
                {stats?.approved ?? 0}
              </div>
              <div className="stat-label">{t('status.APPROVED')}</div>
            </div>
            <div className="stat-card">
              <div className="stat-value" style={{ color: 'var(--red-600)' }}>
                {stats?.rejected ?? 0}
              </div>
              <div className="stat-label">{t('status.REJECTED')}</div>
            </div>
            <div className="stat-card">
              <div className="stat-value" style={{ color: 'var(--violet-600)' }}>
                {stats?.scored ?? 0}
              </div>
              <div className="stat-label">{t('committee.scoredCount')}</div>
            </div>
          </div>

          {stats?.avg_score != null && (
            <div
              className="card"
              style={{
                marginBottom: 24,
                background:
                  'linear-gradient(135deg, var(--violet-50), var(--surface))',
                borderColor: 'var(--violet-200)',
              }}
            >
              <div
                className="card-body"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 16,
                  flexWrap: 'wrap',
                }}
              >
                <div>
                  <div className="stat-label" style={{ marginBottom: 4 }}>
                    {t('committee.averageScore')}
                  </div>
                  <div
                    style={{
                      fontSize: '2.5rem',
                      fontWeight: 800,
                      color: 'var(--violet-700)',
                      lineHeight: 1,
                      letterSpacing: '-0.03em',
                    }}
                  >
                    {stats.avg_score}{' '}
                    <span
                      style={{
                        fontSize: '1rem',
                        fontWeight: 500,
                        color: 'var(--text-muted)',
                      }}
                    >
                      / 10
                    </span>
                  </div>
                  <div
                    style={{
                      fontSize: '.85rem',
                      color: 'var(--text-muted)',
                      marginTop: 4,
                    }}
                  >
                    {t('committee.basedOnScores', {
                      count: stats.scored,
                      defaultValue: `Based on ${stats.scored} scored application(s)`,
                    })}
                  </div>
                </div>
                <Link className="button button-primary" to="/committee/review">
                  {t('committee.goReview')}
                </Link>
              </div>
            </div>
          )}

          {awaiting > 0 && (
            <div className="verification-card" style={{ marginBottom: 24 }}>
              <span>⏳</span>
              <div style={{ flex: 1 }}>
                <strong>
                  {t('committee.awaitingScoreHeader', {
                    count: awaiting,
                    defaultValue: `${awaiting} application(s) are awaiting scoring.`,
                  })}
                </strong>
                <p style={{ margin: '4px 0 0', opacity: 0.85 }}>
                  {t('committee.awaitingScoreBody')}
                </p>
              </div>
              <Link className="button button-primary" to="/committee/review">
                {t('committee.goReview')}
              </Link>
            </div>
          )}

          <h2 style={{ marginTop: 32 }}>{t('officer.quickActions')}</h2>
          <div className="feature-grid">
            <Link to="/committee/review" className="feature-card" style={{ color: 'inherit' }}>
              <span className="feature-number">01</span>
              <h3>{t('committee.reviewAll')}</h3>
              <p>{t('committee.reviewAllDesc')}</p>
            </Link>
            <Link to="/committee/review" className="feature-card" style={{ color: 'inherit' }}>
              <span className="feature-number">02</span>
              <h3>{t('committee.scoringTitle')}</h3>
              <p>{t('committee.scoringDesc')}</p>
            </Link>
            <Link to="/committee/review" className="feature-card" style={{ color: 'inherit' }}>
              <span className="feature-number">03</span>
              <h3>{t('committee.decisionsTitle')}</h3>
              <p>{t('committee.decisionsDesc')}</p>
            </Link>
          </div>
        </>
      )}
    </AppLayout>
  )
}