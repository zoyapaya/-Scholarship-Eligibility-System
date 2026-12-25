import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { scholarshipApi } from '../../api/scholarshipApi.js'
import AppLayout from '../../components/layout/AppLayout.jsx'
import Loader from '../../components/common/Loader.jsx'
import EmptyState from '../../components/common/EmptyState.jsx'

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1600&q=80'

function daysLeft(end) {
  const diff = new Date(end).getTime() - Date.now()
  if (diff <= 0) return 0
  return Math.ceil(diff / (1000 * 60 * 60 * 24))
}

export default function ScholarshipListPage() {
  const { t } = useTranslation()
  const [list, setList] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')

  useEffect(() => {
    scholarshipApi
      .listPublic()
      .then(setList)
      .catch(() => setList([]))
      .finally(() => setLoading(false))
  }, [])

  const filtered = list.filter((s) =>
    s.title.toLowerCase().includes(search.toLowerCase()) ||
    s.description.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <AppLayout>
      <section
        className="app-hero app-hero--image"
        style={{ '--app-hero-image': `url(${HERO_IMAGE})` }}
      >
        <span className="app-hero__eyebrow">
          🎓 {list.length} {list.length === 1 ? 'opportunity' : 'opportunities'}
        </span>
        <h1>{t('scholarships.listTitle')}</h1>
        <p>{t('scholarships.listSubtitle')}</p>

        <div style={{ marginTop: 24, position: 'relative', maxWidth: 500 }}>
          <input
            type="text"
            placeholder="Search scholarships…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="app-input"
            style={{
              paddingLeft: 48,
              background: 'rgba(255,255,255,.97)',
              border: '1px solid rgba(255,255,255,.25)',
              boxShadow: '0 8px 24px rgba(0,0,0,.18)',
            }}
          />
          <span
            style={{
              position: 'absolute',
              left: 16, top: '50%', transform: 'translateY(-50%)',
              opacity: .5, pointerEvents: 'none',
            }}
          >
            🔍
          </span>
        </div>
      </section>

      {loading ? (
        <Loader />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon="📭"
          title={search ? 'No scholarships match your search' : t('scholarships.emptyTitle')}
          description={search ? 'Try a different keyword or clear the search.' : t('scholarships.emptyDescription')}
        />
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: 20,
          }}
        >
          {filtered.map((s) => {
            const days = daysLeft(s.application_end)
            const criteriaCount = s.eligibility_criteria?.length || 0
            const urgent = days <= 7

            return (
              <Link
                key={s.id}
                to={`/scholarships/${s.id}`}
                className="app-card app-card--hover"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  padding: 28,
                  textDecoration: 'none',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <span
                  style={{
                    position: 'absolute',
                    top: 0, left: 0, right: 0,
                    height: 4,
                    background: urgent
                      ? 'linear-gradient(90deg, #f59e0b, #dc2626)'
                      : 'linear-gradient(90deg, #c9a227, #e0c158)',
                  }}
                />

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 18, gap: 12 }}>
                  <div
                    style={{
                      display: 'grid',
                      placeItems: 'center',
                      width: 48, height: 48,
                      borderRadius: 12,
                      background: 'linear-gradient(135deg, rgba(201,162,39,.15), rgba(10,31,68,.05))',
                      fontSize: 22,
                    }}
                  >
                    🎓
                  </div>
                  <span className={`app-badge ${urgent ? 'app-badge--danger' : 'app-badge--success'}`}>
                    {days <= 0 ? 'Closing today' : days === 1 ? '1 day left' : `${days} days left`}
                  </span>
                </div>

                <h3 style={{ fontSize: 19, fontWeight: 700, marginBottom: 8, lineHeight: 1.25 }}>
                  {s.title}
                </h3>

                <p
                  style={{
                    fontSize: 14,
                    color: 'var(--app-text-muted)',
                    lineHeight: 1.55,
                    marginBottom: 20,
                    flex: 1,
                    display: '-webkit-box',
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                  }}
                >
                  {s.description}
                </p>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: 12,
                    padding: '14px 0',
                    borderTop: '1px solid var(--app-border)',
                    marginBottom: 16,
                  }}
                >
                  <div>
                    <div style={{ fontSize: 11, color: 'var(--app-text-muted)', textTransform: 'uppercase', letterSpacing: '.05em', fontWeight: 600, marginBottom: 3 }}>
                      Award
                    </div>
                    <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--app-navy)' }}>
                      {s.amount} {s.currency}
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: 11, color: 'var(--app-text-muted)', textTransform: 'uppercase', letterSpacing: '.05em', fontWeight: 600, marginBottom: 3 }}>
                      Awards
                    </div>
                    <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--app-navy)' }}>
                      {s.number_of_awards}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
                  <span style={{ fontSize: 13, color: 'var(--app-text-muted)' }}>
                    📋 {criteriaCount === 0 ? 'No criteria' : `${criteriaCount} ${criteriaCount === 1 ? 'criterion' : 'criteria'}`}
                  </span>
                  <span className="app-btn app-btn--primary app-btn--sm" style={{ pointerEvents: 'none' }}>
                    View details →
                  </span>
                </div>
              </Link>
            )
          })}
        </div>
      )}
    </AppLayout>
  )
}