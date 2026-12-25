import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { scholarshipApi } from '../../api/scholarshipApi.js'
import { applicationApi } from '../../api/applicationApi.js'
import AppLayout from '../../components/layout/AppLayout.jsx'
import Loader from '../../components/common/Loader.jsx'

// ─────────────────────────────────────────────────────────────
// One field — typed by criterion.data_type
// ─────────────────────────────────────────────────────────────
function FieldInput({ criterion, value, onChange }) {
  const { t } = useTranslation()
  const { field_key, label, data_type, is_mandatory, description } = criterion

  const required = is_mandatory
  const commonProps = {
    name: field_key,
    value: value ?? '',
    onChange,
    required,
    id: `field-${field_key}`,
  }

  let input

  switch (data_type) {
    case 'BOOLEAN':
      input = (
        <div style={{ display: 'flex', gap: 12, marginTop: 6 }}>
          {[
            { v: 'true', label: t('apply.yes', 'Yes'), icon: '✓' },
            { v: 'false', label: t('apply.no', 'No'), icon: '✗' },
          ].map((opt) => {
            const selected = value === opt.v
            return (
              <button
                key={opt.v}
                type="button"
                onClick={() =>
                  onChange({ target: { name: field_key, value: opt.v } })
                }
                style={{
                  flex: 1,
                  padding: '14px 16px',
                  borderRadius: 10,
                  border: `2px solid ${selected ? 'var(--violet-500)' : 'var(--border-strong)'}`,
                  background: selected ? 'var(--violet-50)' : 'var(--surface)',
                  color: selected ? 'var(--violet-700)' : 'var(--text)',
                  fontWeight: 600,
                  fontSize: '.9rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                  transition: 'all 180ms ease',
                  fontFamily: 'inherit',
                }}
              >
                <span style={{ fontSize: '1.1rem' }}>{opt.icon}</span>
                {opt.label}
              </button>
            )
          })}
        </div>
      )
      break

    case 'INTEGER':
      input = (
        <input
          type="number"
          step="1"
          placeholder={t('apply.enterNumber', 'Enter a number')}
          {...commonProps}
        />
      )
      break

    case 'DECIMAL':
      input = (
        <input
          type="number"
          step="0.01"
          placeholder={t('apply.enterNumber', 'Enter a number')}
          {...commonProps}
        />
      )
      break

    case 'DATE':
      input = <input type="date" {...commonProps} />
      break

    default:
      input = (
        <input
          type="text"
          placeholder={t('apply.enterText', 'Enter your answer')}
          {...commonProps}
        />
      )
  }

  return (
    <div
      style={{
        padding: 20,
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: 12,
        marginBottom: 16,
        transition: 'border-color 180ms ease',
      }}
    >
      <label
        htmlFor={`field-${field_key}`}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 8,
          marginBottom: 6,
          fontWeight: 600,
          fontSize: '.9375rem',
          color: 'var(--slate-900)',
        }}
      >
        <span>
          {label}
          {required && (
            <span
              style={{
                color: 'var(--red-500)',
                marginInlineStart: 4,
                fontSize: '1.1em',
              }}
            >
              *
            </span>
          )}
        </span>
        <span
          className="badge badge-muted"
          style={{ fontSize: '.65rem', textTransform: 'capitalize' }}
        >
          {data_type.toLowerCase()}
        </span>
      </label>

      {description && (
        <p
          style={{
            fontSize: '.85rem',
            color: 'var(--text-muted)',
            margin: '0 0 10px',
            lineHeight: 1.5,
          }}
        >
          {description}
        </p>
      )}

      {input}
    </div>
  )
}

// ─────────────────────────────────────────────────────────────
// Confirmation modal
// ─────────────────────────────────────────────────────────────
function ConfirmDialog({ open, onCancel, onConfirm, busy, summary }) {
  const { t } = useTranslation()
  if (!open) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(15, 23, 42, 0.6)',
        backdropFilter: 'blur(4px)',
        zIndex: 100,
        display: 'grid',
        placeItems: 'center',
        padding: 20,
        animation: 'fadeIn 180ms ease',
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget && !busy) onCancel()
      }}
    >
      <div
        style={{
          background: 'var(--surface)',
          borderRadius: 20,
          padding: 32,
          maxWidth: 480,
          width: '100%',
          boxShadow: '0 24px 48px rgba(15, 23, 42, 0.2)',
          animation: 'slideUp 260ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <div
          style={{
            width: 56,
            height: 56,
            borderRadius: '50%',
            background:
              'linear-gradient(135deg, var(--violet-100), var(--violet-50))',
            display: 'grid',
            placeItems: 'center',
            fontSize: '1.5rem',
            marginBottom: 20,
          }}
        >
          📤
        </div>
        <h2 style={{ marginBottom: 8, fontSize: '1.375rem' }}>
          {t('apply.confirmTitle', 'Submit your application?')}
        </h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: 20 }}>
          {t(
            'apply.confirmBody',
            'Once submitted, you cannot edit your answers. Make sure everything is correct.'
          )}
        </p>

        <div
          style={{
            background: 'var(--slate-50)',
            borderRadius: 10,
            padding: 16,
            marginBottom: 24,
            fontSize: '.875rem',
            maxHeight: 200,
            overflowY: 'auto',
          }}
        >
          {summary.map((s) => (
            <div
              key={s.key}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                padding: '6px 0',
                borderBottom: '1px solid var(--border)',
              }}
            >
              <span style={{ color: 'var(--text-muted)' }}>{s.label}</span>
              <strong style={{ color: 'var(--slate-900)' }}>
                {String(s.value ?? '—')}
              </strong>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 10 }}>
          <button
            className="button button-quiet"
            onClick={onCancel}
            disabled={busy}
            style={{ flex: 1 }}
          >
            {t('apply.reviewAgain', 'Review again')}
          </button>
          <button
            className="button button-primary"
            onClick={onConfirm}
            disabled={busy}
            style={{ flex: 1 }}
          >
            {busy
              ? t('common.loading')
              : t('apply.confirmButton', 'Submit')}
          </button>
        </div>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────
// Main page
// ─────────────────────────────────────────────────────────────
export default function ApplyPage() {
  const { t } = useTranslation()
  const { scholarshipId } = useParams()
  const navigate = useNavigate()

  const [scholarship, setScholarship] = useState(null)
  const [answers, setAnswers] = useState({})
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)

  useEffect(() => {
    scholarshipApi
      .getPublic(scholarshipId)
      .then(setScholarship)
      .catch(() => setError(t('scholarships.notFound')))
  }, [scholarshipId, t])

  const onChange = (e) => {
    const { name, value } = e.target
    setAnswers((a) => ({ ...a, [name]: value }))
  }

  // Live eligibility check (client-side preview)
  const criteria = scholarship?.eligibility_criteria || []

  const { missingRequired, previewEligible } = useMemo(() => {
    let missing = 0
    let failed = 0
    for (const c of criteria) {
      const v = answers[c.field_key]
      if (v === undefined || v === '') {
        if (c.is_mandatory) missing++
        continue
      }
      // simple inline check for boolean and numeric
      const expected = c.expected_value
      const op = c.operator
      const actual = c.data_type === 'BOOLEAN' ? v === 'true'
        : c.data_type === 'INTEGER' ? parseInt(v, 10)
        : c.data_type === 'DECIMAL' ? parseFloat(v)
        : v

      let ok = true
      if (op === 'EQ') ok = actual === expected
      else if (op === 'NE') ok = actual !== expected
      else if (op === 'GT') ok = actual > expected
      else if (op === 'GTE') ok = actual >= expected
      else if (op === 'LT') ok = actual < expected
      else if (op === 'LTE') ok = actual <= expected
      else if (op === 'CONTAINS') ok = String(actual).includes(String(expected))

      if (!ok && c.is_mandatory) failed++
    }
    return {
      missingRequired: missing,
      previewEligible: failed === 0,
    }
  }, [answers, criteria])

  // Normalize before submit
  const normalize = (criteria, raw) => {
    const out = {}
    for (const c of criteria) {
      const v = raw[c.field_key]
      if (v === undefined || v === '') continue
      if (c.data_type === 'BOOLEAN') out[c.field_key] = v === 'true'
      else if (c.data_type === 'INTEGER') out[c.field_key] = parseInt(v, 10)
      else if (c.data_type === 'DECIMAL') out[c.field_key] = parseFloat(v)
      else out[c.field_key] = v
    }
    return out
  }

  const openConfirm = (e) => {
    e.preventDefault()
    setError('')

    if (missingRequired > 0) {
      setError(
        t('apply.fillAll', 'Please fill in all required fields.')
      )
      return
    }

    setShowConfirm(true)
  }

  const doSubmit = async () => {
    setBusy(true)
    setError('')
    try {
      const applicant_data = normalize(criteria, answers)
      const created = await applicationApi.create(scholarship.id, applicant_data)
      navigate('/student/applications', {
        state: { created: created?.id },
      })
    } catch (err) {
      const d = err?.response?.data
      setError(
        typeof d === 'string'
          ? d
          : d?.detail
          ? d.detail
          : d?.non_field_errors
          ? d.non_field_errors[0]
          : JSON.stringify(d)
      )
      setShowConfirm(false)
    } finally {
      setBusy(false)
    }
  }

  const summary = criteria.map((c) => ({
    key: c.field_key,
    label: c.label,
    value:
      c.data_type === 'BOOLEAN'
        ? answers[c.field_key] === 'true'
          ? t('apply.yes', 'Yes')
          : answers[c.field_key] === 'false'
          ? t('apply.no', 'No')
          : '—'
        : answers[c.field_key],
  }))

  if (error && !scholarship) {
    return (
      <AppLayout>
        <p className="form-result error">{error}</p>
        <Link className="button button-outline" to="/scholarships">
          ← {t('btn.backToList')}
        </Link>
      </AppLayout>
    )
  }
  if (!scholarship) {
    return (
      <AppLayout>
        <Loader />
      </AppLayout>
    )
  }

  const criteriaCount = criteria.length

  return (
    <AppLayout>
      {/* Header */}
      <div style={{ marginBottom: 28 }}>
        <Link
          to={`/scholarships/${scholarship.id}`}
          style={{
            fontSize: '.85rem',
            color: 'var(--text-muted)',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            marginBottom: 12,
          }}
        >
          ← {t('btn.back', 'Back')}
        </Link>

        <h1 style={{ marginBottom: 8 }}>
          {t('apply.title', 'Apply for')} {scholarship.title}
        </h1>
        <p style={{ color: 'var(--text-muted)', margin: 0, maxWidth: 620 }}>
          {t(
            'apply.subtitle',
            'Fill in each eligibility criterion below. Your answers will be checked automatically before submission.'
          )}
        </p>
      </div>

      {/* Two-column layout */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns:
            'minmax(0, 1fr) 360px',
          gap: 28,
          alignItems: 'flex-start',
        }}
      >
        {/* LEFT — Form */}
        <form onSubmit={openConfirm}>
          {criteriaCount === 0 ? (
            <div
              style={{
                padding: 28,
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                borderRadius: 12,
                textAlign: 'center',
                marginBottom: 20,
              }}
            >
              <div style={{ fontSize: '2rem', marginBottom: 12 }}>📝</div>
              <h3 style={{ marginBottom: 6 }}>
                {t('apply.noCriteria', 'No additional information required')}
              </h3>
              <p style={{ color: 'var(--text-muted)', margin: 0 }}>
                {t(
                  'apply.noCriteriaHint',
                  'This scholarship has no eligibility criteria. You can submit directly.'
                )}
              </p>
            </div>
          ) : (
            <>
              <div
                style={{
                  fontSize: '.8125rem',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '.06em',
                  color: 'var(--text-muted)',
                  marginBottom: 12,
                }}
              >
                {t('apply.criteriaTitle', 'Eligibility criteria')}
              </div>

              {criteria.map((c) => (
                <FieldInput
                  key={c.id}
                  criterion={c}
                  value={answers[c.field_key]}
                  onChange={onChange}
                />
              ))}
            </>
          )}

          {error && (
            <p className="form-result error" style={{ marginTop: 16 }}>
              {error}
            </p>
          )}

          <div
            style={{
              display: 'flex',
              gap: 12,
              marginTop: 24,
              flexWrap: 'wrap',
            }}
          >
            <button
              className="button button-primary button-large"
              type="submit"
              disabled={busy}
            >
              {busy ? t('common.loading') : t('apply.submit', 'Review & submit')}
            </button>
            <button
              type="button"
              className="button button-quiet"
              onClick={() => navigate(-1)}
              disabled={busy}
            >
              {t('btn.cancel')}
            </button>
          </div>
        </form>

        {/* RIGHT — Sticky sidebar */}
        <aside
          style={{
            position: 'sticky',
            top: 92,
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
          }}
        >
          {/* Scholarship summary */}
          <div className="card">
            <div className="card-header">
              <h3 style={{ margin: 0, fontSize: '.9375rem' }}>
                {t('apply.summaryTitle', 'Scholarship summary')}
              </h3>
            </div>
            <div className="card-body" style={{ padding: 20 }}>
              <h4 style={{ margin: '0 0 6px', fontSize: '.95rem' }}>
                {scholarship.title}
              </h4>
              <p
                style={{
                  fontSize: '.8125rem',
                  color: 'var(--text-muted)',
                  margin: '0 0 16px',
                  lineHeight: 1.5,
                  display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden',
                }}
              >
                {scholarship.description}
              </p>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: 12,
                  paddingTop: 14,
                  borderTop: '1px solid var(--border)',
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: '.7rem',
                      textTransform: 'uppercase',
                      letterSpacing: '.05em',
                      color: 'var(--text-muted)',
                      fontWeight: 600,
                    }}
                  >
                    {t('scholarships.awardAmount')}
                  </div>
                  <div
                    style={{
                      fontSize: '.95rem',
                      fontWeight: 700,
                      color: 'var(--slate-900)',
                      marginTop: 2,
                    }}
                  >
                    {scholarship.amount} {scholarship.currency}
                  </div>
                </div>
                <div>
                  <div
                    style={{
                      fontSize: '.7rem',
                      textTransform: 'uppercase',
                      letterSpacing: '.05em',
                      color: 'var(--text-muted)',
                      fontWeight: 600,
                    }}
                  >
                    {t('scholarships.awardsAvailable')}
                  </div>
                  <div
                    style={{
                      fontSize: '.95rem',
                      fontWeight: 700,
                      color: 'var(--slate-900)',
                      marginTop: 2,
                    }}
                  >
                    {scholarship.number_of_awards}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Live progress */}
          <div
            className="card"
            style={{
              background: previewEligible
                ? 'linear-gradient(135deg, var(--emerald-50), var(--surface))'
                : missingRequired > 0
                ? 'linear-gradient(135deg, var(--amber-50), var(--surface))'
                : 'linear-gradient(135deg, var(--red-50), var(--surface))',
              borderColor: previewEligible
                ? 'var(--emerald-200, #a7f3d0)'
                : missingRequired > 0
                ? 'var(--amber-200, #fde68a)'
                : 'var(--red-200, #fecaca)',
            }}
          >
            <div className="card-body" style={{ padding: 20 }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  marginBottom: 8,
                }}
              >
                <span style={{ fontSize: '1.25rem' }}>
                  {previewEligible ? '✓' : missingRequired > 0 ? '📝' : '⚠️'}
                </span>
                <strong style={{ fontSize: '.9375rem' }}>
                  {previewEligible
                    ? t('apply.looksGood', 'Looks good!')
                    : missingRequired > 0
                    ? t('apply.incomplete', 'Incomplete')
                    : t('apply.mightNotQualify', 'May not qualify')}
                </strong>
              </div>
              <p
                style={{
                  fontSize: '.8125rem',
                  color: 'var(--text-secondary)',
                  margin: 0,
                  lineHeight: 1.5,
                }}
              >
                {previewEligible
                  ? t(
                      'apply.looksGoodHint',
                      'All required fields are filled and appear to meet the criteria.'
                    )
                  : missingRequired > 0
                  ? t('apply.incompleteHint', {
                      count: missingRequired,
                      defaultValue: `Please fill ${missingRequired} more required field(s).`,
                    })
                  : t(
                      'apply.mightNotQualifyHint',
                      'Some answers may not meet the criteria. You can still submit, but eligibility will be evaluated by the system.'
                    )}
              </p>
            </div>
          </div>

          {/* Help */}
          <div
            style={{
              padding: 16,
              background: 'var(--slate-50)',
              borderRadius: 10,
              fontSize: '.8125rem',
              color: 'var(--text-muted)',
              lineHeight: 1.55,
            }}
          >
            <strong
              style={{
                color: 'var(--slate-700)',
                display: 'block',
                marginBottom: 6,
              }}
            >
              💡 {t('apply.tip', 'Tip')}
            </strong>
            {t(
              'apply.tipBody',
              'Your answers will be checked automatically. If a required criterion is not met, the application may be marked ineligible.'
            )}
          </div>
        </aside>
      </div>

      {/* Confirmation modal */}
      <ConfirmDialog
        open={showConfirm}
        onCancel={() => setShowConfirm(false)}
        onConfirm={doSubmit}
        busy={busy}
        summary={summary}
      />
    </AppLayout>
  )
}