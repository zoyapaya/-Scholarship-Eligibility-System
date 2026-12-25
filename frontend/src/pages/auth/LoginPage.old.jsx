import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useAuth } from '../../context/AuthContext.jsx'
import { DASHBOARD_BY_ROLE } from '../../constants/auth.js'
import LanguageSwitcher from '../../components/language/LanguageSwitcher.jsx'
import './LoginPage.css'                                        // ← MUST BE HERE

import pic11 from '../../assets/pic11.png'                      // ← MUST BE HERE
import pic12 from '../../assets/pic12.png'                      // ← MUST BE HERE
import pic13 from '../../assets/pic13.webp'                     // ← MUST BE HERE
export default function LoginPage() {
  const { t, i18n } = useTranslation()
  const { user, login } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ username: '', password: '' })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const language = i18n.resolvedLanguage || 'en'
  useEffect(() => {
    document.documentElement.lang = language
    document.documentElement.dir =
      language === 'fa' || language === 'ps' ? 'rtl' : 'ltr'
  }, [language])

  useEffect(() => {
    if (!user) return
    const dest = DASHBOARD_BY_ROLE[user.role] || '/'
    navigate(dest, { replace: true })
  }, [user, navigate])

  const onSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setBusy(true)
    try {
      await login(form.username, form.password)
    } catch (err) {
      console.error('[login] failed:', err?.response?.data)
      setError(t('auth.signInError'))
    } finally {
      setBusy(false)
    }
  }

  return (
    <main
      className="login-section"
      style={{ minHeight: '100vh', position: 'relative' }}
    >
      <div
        style={{
          position: 'fixed',
          top: 20,
          insetInlineEnd: 20,
          zIndex: 100,
        }}
      >
        <LanguageSwitcher />
      </div>

      <div>
        <Link
          to="/"
          className="brand"
          style={{ marginBottom: 32, display: 'inline-flex' }}
        >
          <span className="brand-mark">KU</span>
          <span>{t('brand')}</span>
        </Link>

        <h2>{t('auth.welcomeBack')}</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: 24 }}>
          {t('auth.signInSubtitle')}
        </p>

        <p style={{ fontSize: '.9rem' }}>
          <Link to="/">← {t('nav.home')}</Link>
        </p>
      </div>

      <form className="login-form" onSubmit={onSubmit}>
        <h3 style={{ marginTop: 0, marginBottom: 4 }}>
          {t('auth.welcomeBack')}
        </h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '.9rem', margin: 0 }}>
          {t('auth.signInSubtitle')}
        </p>

        <label style={{ marginTop: 8 }}>
          {t('common.username')}
          <input
            required
            autoComplete="username"
            value={form.username}
            onChange={(e) => setForm({ ...form, username: e.target.value })}
            autoFocus
          />
        </label>

        <label>
          {t('common.password')}
          <input
            required
            type="password"
            autoComplete="current-password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
        </label>

        {error && <p className="form-result error">{error}</p>}

        <button
          className="button button-primary button-large"
          type="submit"
          disabled={busy}
          style={{ marginTop: 8 }}
        >
          {busy ? t('common.loading') : t('nav.signIn')}
        </button>

        <p
          style={{
            textAlign: 'center',
            margin: 0,
            fontSize: '.875rem',
            color: 'var(--text-muted)',
          }}
        >
          {t('auth.noAccount')}{' '}
          <Link to="/register" style={{ fontWeight: 600 }}>
            {t('auth.createAccount')}
          </Link>
        </p>
      </form>
    </main>
  )
}