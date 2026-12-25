import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useAuth } from '../../context/AuthContext.jsx'
import { DASHBOARD_BY_ROLE } from '../../constants/auth.js'
import LanguageSwitcher from '../../components/language/LanguageSwitcher.jsx'
import './LoginPage.css'

import pic11 from '../../assets/pic11.png'
import pic12 from '../../assets/pic12.png'
import pic13 from '../../assets/pic13.webp'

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
    <main className="login-page">
      {/* Background picture (pic3) */}
      <div className="login-bg" aria-hidden="true" />

      {/* Language switcher */}
      <div className="login-lang">
        <LanguageSwitcher />
      </div>

      {/* Left decorative image (pic11) */}
      <aside className="login-side login-side--left" aria-hidden="true">
        <img src={pic11} alt="" loading="eager" />
      </aside>

      {/* Right decorative image (pic13) */}
      <aside className="login-side login-side--right" aria-hidden="true">
        <img src={pic13} alt="" loading="eager" />
      </aside>

      {/* Center card with pic12 + form */}
      <section className="login-card">
        {/* pic12 as card header visual */}
        <div className="login-card__visual">
          <img src={pic12} alt="" loading="eager" />
          <div className="login-card__visual-overlay">
            <span className="login-card__eyebrow">Kabul University</span>
            <h2 className="login-card__title">Scholarship Portal</h2>
          </div>
        </div>

        {/* Form */}
        <div className="login-card__form">
          <Link to="/" className="login-card__brand">
            <span className="login-card__logo">KU</span>
            <span>{t('brand')}</span>
          </Link>

          <h1>{t('auth.welcomeBack')}</h1>
          <p className="login-card__subtitle">{t('auth.signInSubtitle')}</p>

          <form onSubmit={onSubmit}>
            <label className="login-field">
              <span>{t('common.username')}</span>
              <input
                required
                autoComplete="username"
                value={form.username}
                onChange={(e) => setForm({ ...form, username: e.target.value })}
                autoFocus
                disabled={busy}
              />
            </label>

            <label className="login-field">
              <span>{t('common.password')}</span>
              <input
                required
                type="password"
                autoComplete="current-password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                disabled={busy}
              />
            </label>

            {error && <p className="login-error">{error}</p>}

            <button className="login-submit" type="submit" disabled={busy}>
              {busy ? t('common.loading') : t('nav.signIn')}
            </button>

            <p className="login-footer">
              {t('auth.noAccount')}{' '}
              <Link to="/register">{t('auth.createAccount')}</Link>
            </p>

            <p className="login-home">
              <Link to="/">← {t('nav.home')}</Link>
            </p>
          </form>
        </div>
      </section>
    </main>
  )
}