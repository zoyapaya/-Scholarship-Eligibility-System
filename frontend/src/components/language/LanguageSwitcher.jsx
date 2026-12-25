import { useTranslation } from 'react-i18next'

const OPTIONS = [
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'fa', label: 'دری',     short: 'دری' },
  { code: 'ps', label: 'پښتو',    short: 'پښ' },
]

export default function LanguageSwitcher({ compact = false }) {
  const { i18n } = useTranslation()
  const current = i18n.resolvedLanguage || 'en'

  const change = (code) => {
    i18n.changeLanguage(code)
    document.documentElement.lang = code
    document.documentElement.dir =
      code === 'fa' || code === 'ps' ? 'rtl' : 'ltr'
    localStorage.setItem('lang', code)
  }

  if (compact) {
    return (
      <select
        value={current}
        onChange={(e) => change(e.target.value)}
        aria-label="Language"
        style={{
          padding: '6px 10px',
          fontSize: '.85rem',
          borderRadius: 8,
          border: '1px solid var(--border-strong)',
          background: 'var(--surface)',
          cursor: 'pointer',
          fontFamily: 'inherit',
          margin: 0,
          width: 'auto',
        }}
      >
        {OPTIONS.map((o) => (
          <option key={o.code} value={o.code}>
            {o.short}
          </option>
        ))}
      </select>
    )
  }

  return (
    <div
      role="group"
      aria-label="Language"
      style={{
        display: 'inline-flex',
        padding: 3,
        gap: 2,
        background: 'var(--slate-100)',
        borderRadius: 10,
        border: '1px solid var(--border)',
        boxShadow: 'var(--sh-xs)',
      }}
    >
      {OPTIONS.map((o) => {
        const active = current === o.code
        return (
          <button
            key={o.code}
            onClick={() => change(o.code)}
            aria-pressed={active}
            type="button"
            style={{
              padding: '5px 10px',
              borderRadius: 7,
              border: 'none',
              background: active ? 'var(--surface)' : 'transparent',
              color: active ? 'var(--violet-700)' : 'var(--text-muted)',
              fontWeight: active ? 600 : 500,
              fontSize: '.78rem',
              cursor: 'pointer',
              boxShadow: active ? 'var(--sh-xs)' : 'none',
              transition: 'all 150ms ease',
              fontFamily: 'inherit',
            }}
          >
            {o.label}
          </button>
        )
      })}
    </div>
  )
}