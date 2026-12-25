import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { applicationApi } from '../../api/applicationApi.js'
import AppLayout from '../../components/layout/AppLayout.jsx'
import Loader from '../../components/common/Loader.jsx'
import EmptyState from '../../components/common/EmptyState.jsx'
import { useAuth } from '../../context/AuthContext.jsx'

const TABS = (t) => [
  { key: '',             label: t('common.total') },
  { key: 'SUBMITTED',    label: t('status.SUBMITTED') },
  { key: 'UNDER_REVIEW', label: t('status.UNDER_REVIEW') },
  { key: 'APPROVED',     label: t('status.APPROVED') },
  { key: 'REJECTED',     label: t('status.REJECTED') },
]

const badgeFor = (s) =>
  s === 'APPROVED' ? 'badge-success'
  : s === 'REJECTED' ? 'badge-danger'
  : s === 'UNDER_REVIEW' ? 'badge-info'
  : 'badge-warning'

export default function ApplicationReviewPage() {
  const { t } = useTranslation()
  const { user } = useAuth()
  const [filter, setFilter] = useState('SUBMITTED')
  const [list, setList] = useState([])
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState({})
  const [scores, setScores] = useState({})

  const canScore = user && ['COMMITTEE', 'ADMIN'].includes(user.role)

  const loadStats = () => applicationApi.stats().then(setStats).catch(() => {})

  const load = () => {
    setLoading(true)
    const params = filter ? { status: filter } : {}
    applicationApi
      .reviewList(params)
      .then(setList)
      .catch(() => setList([]))
      .finally(() => setLoading(false))
  }

  useEffect(() => { loadStats() }, [])
  useEffect(() => { load() }, [filter])

  const setStatus = async (id, status) => {
    setBusy((b) => ({ ...b, [id]: true }))
    try {
      await applicationApi.updateStatus(id, status)
      await Promise.all([load(), loadStats()])
    } catch (err) {
      alert(JSON.stringify(err?.response?.data || err.message))
    } finally {
      setBusy((b) => ({ ...b, [id]: false }))
    }
  }

  const saveScore = async (a) => {
    const entry = scores[a.id] || {}
    const score = entry.score ?? a.committee_score
    const notes = entry.notes ?? a.committee_notes ?? ''

    if (!score || score < 1 || score > 10) {
      return alert(t('committee.scoreError', 'Score must be between 1 and 10.'))
    }

    setBusy((b) => ({ ...b, [`score-${a.id}`]: true }))
    try {
      await applicationApi.score(a.id, { score: parseInt(score, 10), notes })
      setScores((s) => {
        const n = { ...s }
        delete n[a.id]
        return n
      })
      await Promise.all([load(), loadStats()])
    } catch (err) {
      alert(JSON.stringify(err?.response?.data || err.message))
    } finally {
      setBusy((b) => ({ ...b, [`score-${a.id}`]: false }))
    }
  }

  const countFor = (key) => {
    if (!stats) return null
    if (!key) return stats.total
    return stats[key.toLowerCase()] ?? 0
  }

  return (
    <AppLayout>
      <div className="page-header">
        <h1>{t('officer.applicationsTitle')}</h1>
        <p>{t('officer.applicationsSubtitle')}</p>
      </div>

      {/* Top stats */}
      {stats && (
        <div className="stat-grid" style={{ marginBottom: 20 }}>
          <div className="stat-card">
            <div className="stat-value">{stats.total}</div>
            <div className="stat-label">{t('common.total')}</div>
          </div>
          <div className="stat-card">
            <div className="stat-value" style={{ color: 'var(--amber-600)' }}>
              {stats.submitted}
            </div>
            <div className="stat-label">{t('status.SUBMITTED')}</div>
          </div>
          <div className="stat-card">
            <div className="stat-value" style={{ color: 'var(--blue-600)' }}>
              {stats.under_review}
            </div>
            <div className="stat-label">{t('status.UNDER_REVIEW')}</div>
          </div>
          <div className="stat-card">
            <div className="stat-value" style={{ color: 'var(--emerald-600)' }}>
              {stats.approved}
            </div>
            <div className="stat-label">{t('status.APPROVED')}</div>
          </div>
          <div className="stat-card">
            <div className="stat-value" style={{ color: 'var(--red-600)' }}>
              {stats.rejected}
            </div>
            <div className="stat-label">{t('status.REJECTED')}</div>
          </div>
          {stats.scored > 0 && (
            <div className="stat-card">
              <div className="stat-value" style={{ color: 'var(--violet-600)' }}>
                {stats.avg_score}
              </div>
              <div className="stat-label">
                {t('committee.averageScore', 'Average score')} ({stats.scored})
              </div>
            </div>
          )}
        </div>
      )}

      {/* Tabs */}
      <div className="tabs" role="tablist">
        {TABS(t).map((tab) => {
          const active = filter === tab.key
          const count = countFor(tab.key)
          return (
            <button
              key={tab.key || 'all'}
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(tab.key)}
            >
              {tab.label}
              {count != null && (
                <span
                  className="badge badge-muted"
                  style={{ marginInlineStart: 8, fontSize: '.72rem' }}
                >
                  {count}
                </span>
              )}
            </button>
          )
        })}
      </div>

      {/* List */}
      {loading ? (
        <Loader />
      ) : list.length === 0 ? (
        <EmptyState
          icon="📄"
          title={
            filter
              ? `${t('common.noData')} — ${filter}`
              : t('common.noData')
          }
          description={t('common.search', 'Switch tabs above or come back later.')}
        />
      ) : (
        list.map((a) => {
          const canApprove =
            a.eligibility_status === 'ELIGIBLE' && a.student_is_verified
          const hasScore = a.committee_score != null
          const isEditingScore =
            canScore &&
            (scores[a.id] !== undefined || !hasScore)

          return (
            <div key={a.id} className="list-item">
              {/* Header */}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: 12,
                }}
              >
                <div>
                  <h3>
                    {a.student_full_name || a.student_username} → {a.scholarship_title}
                  </h3>
                  <p>
                    {t('common.universityId')}: {a.student_university_id || '—'}{' '}
                    <span
                      className={`badge ${
                        a.student_is_verified ? 'badge-success' : 'badge-warning'
                      }`}
                      style={{ marginInlineStart: 6 }}
                    >
                      {a.student_is_verified
                        ? `✓ ${t('common.verified')}`
                        : `! ${t('common.notVerified')}`}
                    </span>
                  </p>
                  <p>
                    {t('common.submitted')}{' '}
                    {new Date(a.submitted_at).toLocaleString()}
                  </p>
                </div>
                <div style={{ textAlign: 'end' }}>
                  <div>
                    <span className={`badge ${badgeFor(a.status)}`}>
                      {t(`status.${a.status}`)}
                    </span>
                  </div>
                  <div style={{ marginTop: 6 }}>
                    <span
                      className={`badge ${
                        a.eligibility_status === 'ELIGIBLE'
                          ? 'badge-success'
                          : a.eligibility_status === 'NOT_ELIGIBLE'
                          ? 'badge-danger'
                          : 'badge-warning'
                      }`}
                    >
                      {t(`status.${a.eligibility_status}`)}
                    </span>
                  </div>
                  {hasScore && (
                    <div style={{ marginTop: 6 }}>
                      <span className="badge badge-info">
                        {t('common.score')}: {a.committee_score}/10
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Warning: student not verified */}
              {!a.student_is_verified && (
                <div
                  style={{
                    marginTop: 12,
                    padding: 10,
                    background: 'var(--amber-50)',
                    color: 'var(--amber-700)',
                    borderRadius: 8,
                    fontSize: '.85rem',
                    border: '1px solid var(--amber-100)',
                  }}
                >
                  ⚠️ {t('officer.studentNotVerifiedWarning',
                    "This student hasn't been verified yet. Go to Verifications to review their documents first."
                  )}
                </div>
              )}

              {/* Expandable */}
              <details style={{ marginTop: 12 }}>
                <summary>{t('applications.applicantAnswers')}</summary>
                <pre
                  style={{
                    fontSize: 12,
                    background: 'var(--slate-50)',
                    padding: 12,
                    borderRadius: 8,
                    overflowX: 'auto',
                  }}
                >
                  {JSON.stringify(a.applicant_data, null, 2)}
                </pre>
              </details>
              <details style={{ marginTop: 8 }}>
                <summary>{t('applications.eligibilityResults')}</summary>
                <ul style={{ paddingInlineStart: 20 }}>
                  {(a.eligibility_results?.results || []).map((r) => (
                    <li
                      key={r.field_key}
                      style={{
                        color: r.passed ? 'var(--emerald-600)' : 'var(--red-600)',
                      }}
                    >
                      {r.passed ? '✓' : '✗'} {r.label} — {String(r.actual_value ?? '—')}
                      {!r.passed && r.reason ? ` · ${r.reason}` : ''}
                    </li>
                  ))}
                </ul>
              </details>

              {/* Status actions */}
              <div
                style={{
                  marginTop: 14,
                  display: 'flex',
                  gap: 8,
                  flexWrap: 'wrap',
                }}
              >
                <button
                  className="button button-quiet"
                  disabled={busy[a.id] || a.status === 'UNDER_REVIEW'}
                  onClick={() => setStatus(a.id, 'UNDER_REVIEW')}
                >
                  {t('btn.markUnderReview')}
                </button>
                <button
                  className="button button-primary"
                  disabled={busy[a.id] || !canApprove}
                  onClick={() => setStatus(a.id, 'APPROVED')}
                  title={
                    a.eligibility_status !== 'ELIGIBLE'
                      ? t('officer.cannotApproveIneligible',
                          'Cannot approve ineligible application')
                      : !a.student_is_verified
                      ? t('officer.cannotApproveUnverified',
                          'Cannot approve application from unverified student')
                      : ''
                  }
                >
                  {t('btn.approve')}
                </button>
                <button
                  className="button button-quiet"
                  disabled={busy[a.id]}
                  onClick={() => setStatus(a.id, 'REJECTED')}
                >
                  {t('btn.reject')}
                </button>
              </div>

              {/* Committee scoring — only for committee/admin */}
              {canScore && (
                <div
                  style={{
                    marginTop: 16,
                    padding: 16,
                    background: 'var(--violet-50)',
                    borderRadius: 10,
                    border: '1px solid var(--violet-100)',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      flexWrap: 'wrap',
                      marginBottom: 8,
                    }}
                  >
                    <strong style={{ color: 'var(--violet-700)' }}>
                      {t('committee.scoreTitle')}:
                    </strong>

                    {hasScore && !isEditingScore ? (
                      <>
                        <span
                          className="badge badge-success"
                          style={{ fontSize: '.85rem', padding: '6px 12px' }}
                        >
                          {a.committee_score}/10
                        </span>
                        <span style={{ color: 'var(--text-muted)', fontSize: '.85rem' }}>
                          {t('committee.scoredBy', 'by')}{' '}
                          {a.reviewed_by_committee_username || '—'}
                          {a.scored_at && (
                            <> · {new Date(a.scored_at).toLocaleDateString()}</>
                          )}
                        </span>
                        <button
                          className="button button-quiet button-sm"
                          onClick={() =>
                            setScores((s) => ({
                              ...s,
                              [a.id]: {
                                score: a.committee_score,
                                notes: a.committee_notes,
                              },
                            }))
                          }
                          style={{ marginInlineStart: 'auto' }}
                        >
                          {t('btn.edit')}
                        </button>
                      </>
                    ) : (
                      <>
                        <input
                          type="number"
                          min={1}
                          max={10}
                          placeholder="1-10"
                          value={scores[a.id]?.score ?? a.committee_score ?? ''}
                          onChange={(e) =>
                            setScores((s) => ({
                              ...s,
                              [a.id]: {
                                ...(s[a.id] || {}),
                                score: e.target.value,
                                notes: s[a.id]?.notes ?? a.committee_notes ?? '',
                              },
                            }))
                          }
                          style={{ width: 100, margin: 0 }}
                        />
                        <span
                          style={{ color: 'var(--text-muted)', fontSize: '.85rem' }}
                        >
                          / 10
                        </span>
                      </>
                    )}
                  </div>

                  {isEditingScore && (
                    <>
                      <textarea
                        placeholder={t('committee.notesPlaceholder')}
                        value={
                          scores[a.id]?.notes ?? a.committee_notes ?? ''
                        }
                        onChange={(e) =>
                          setScores((s) => ({
                            ...s,
                            [a.id]: {
                              ...(s[a.id] || {}),
                              notes: e.target.value,
                              score: s[a.id]?.score ?? a.committee_score ?? '',
                            },
                          }))
                        }
                        rows={2}
                        style={{ marginTop: 4 }}
                      />
                      <div style={{ marginTop: 8, display: 'flex', gap: 8 }}>
                        <button
                          className="button button-primary button-sm"
                          disabled={busy[`score-${a.id}`]}
                          onClick={() => saveScore(a)}
                        >
                          {busy[`score-${a.id}`]
                            ? t('common.loading')
                            : t('btn.saveScore')}
                        </button>
                        {hasScore && (
                          <button
                            className="button button-quiet button-sm"
                            onClick={() =>
                              setScores((s) => {
                                const n = { ...s }
                                delete n[a.id]
                                return n
                              })
                            }
                          >
                            {t('btn.cancel')}
                          </button>
                        )}
                      </div>
                    </>
                  )}

                  {!isEditingScore && a.committee_notes && (
                    <div
                      style={{
                        marginTop: 8,
                        fontSize: '.85rem',
                        color: 'var(--text-secondary)',
                        fontStyle: 'italic',
                        padding: 10,
                        background: 'var(--surface)',
                        borderRadius: 6,
                        border: '1px solid var(--border)',
                      }}
                    >
                      "{a.committee_notes}"
                    </div>
                  )}
                </div>
              )}

              {/* Read-only score display for officers */}
              {!canScore && hasScore && (
                <div
                  style={{
                    marginTop: 16,
                    padding: 12,
                    background: 'var(--slate-50)',
                    borderRadius: 10,
                    border: '1px solid var(--border)',
                    fontSize: '.85rem',
                  }}
                >
                  <strong>{t('committee.scoreTitle')}:</strong>{' '}
                  <span className="badge badge-info">{a.committee_score}/10</span>{' '}
                  <span style={{ color: 'var(--text-muted)' }}>
                    {t('committee.scoredBy', 'by')}{' '}
                    {a.reviewed_by_committee_username || '—'}
                  </span>
                  {a.committee_notes && (
                    <div
                      style={{
                        marginTop: 6,
                        fontStyle: 'italic',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      "{a.committee_notes}"
                    </div>
                  )}
                </div>
              )}
            </div>
          )
        })
      )}
    </AppLayout>
  )
}