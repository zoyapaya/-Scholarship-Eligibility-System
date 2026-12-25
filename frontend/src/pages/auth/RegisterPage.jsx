import { useEffect, useState } from 'react'
import axios from 'axios'
import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import LanguageSwitcher from '../../components/language/LanguageSwitcher.jsx'
import './LoginPage.css'
import './RegisterPage.css'

import pic11 from '../../assets/pic11.png'
import pic12 from '../../assets/pic12.png'
import pic13 from '../../assets/pic13.webp'

const API = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api'

export default function RegisterPage() {
  const { t, i18n } = useTranslation()
  const navigate = useNavigate()
  const language = i18n.resolvedLanguage || 'en'

  const [form, setForm] = useState({
    first_name: '',
    last_name: '',
    username: '',
    email: '',
    university_id: '',
    password: '',
    password_confirm: '',
  })
  const [result, setResult] = useState({ type: '', text: '' })
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    document.documentElement.lang = language
    document.documentElement.dir =
      language === 'fa' || language === 'ps' ? 'rtl' : 'ltr'
  }, [language])

  const onChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value })

  const onSubmit = async (e) => {
    e.preventDefault()
    setResult({ type: '', text: '' })
    setBusy(true)
    try {
      await axios.post(`${API}/accounts/register/`, {
        ...form,
        preferred_language: language,
      })
      setResult({
        type: 'success',
        text: t('auth.registerSuccess'),
      })
      setTimeout(() => navigate('/login'), 1500)
    } catch (err) {
      const d = err?.response?.data
      const text = d
        ? Object.values(d).flat().join(' ')
        : 'Unable to submit your registration. Please try again.'
      setResult({ type: 'error', text })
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

      {/* Center card — wider than login for the form */}
      <section className="login-card login-card--register">
        {/* pic12 as card header visual */}
        <div className="login-card__visual">
          <img src={pic12} alt="" loading="eager" />
          <div className="login-card__visual-overlay">
            <span className="login-card__eyebrow">Kabul University</span>
            <h2 className="login-card__title">Student Registration</h2>
          </div>
        </div>

        {/* Form */}
        <div className="login-card__form">
          <Link to="/" className="login-card__brand">
            <span className="login-card__logo">KU</span>
            <span>{t('brand')}</span>
          </Link>

          <h1>{t('auth.createAccount')}</h1>
          <p className="login-card__subtitle">
            {t('auth.createAccountSubtitle')}
          </p>

          <form onSubmit={onSubmit}>
            <div className="reg-fields">
              <label className="login-field">
                <span>{t('common.firstName')}</span>
                <input
                  required
                  name="first_name"
                  type="text"
                  value={form.first_name}
                  onChange={onChange}
                  autoComplete="given-name"
                  disabled={busy}
                />
              </label>

              <label className="login-field">
                <span>{t('common.lastName')}</span>
                <input
                  required
                  name="last_name"
                  type="text"
                  value={form.last_name}
                  onChange={onChange}
                  autoComplete="family-name"
                  disabled={busy}
                />
              </label>

              <label className="login-field">
                <span>{t('common.username')}</span>
                <input
                  required
                  name="username"
                  type="text"
                  value={form.username}
                  onChange={onChange}
                  autoComplete="username"
                  disabled={busy}
                />
              </label>

              <label className="login-field">
                <span>{t('common.universityId')}</span>
                <input
                  required
                  name="university_id"
                  type="text"
                  value={form.university_id}
                  onChange={onChange}
                  disabled={busy}
                />
              </label>

              <label className="login-field login-field--full">
                <span>{t('common.email')}</span>
                <input
                  required
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={onChange}
                  autoComplete="email"
                  disabled={busy}
                />
              </label>

              <label className="login-field">
                <span>{t('common.password')}</span>
                <input
                  required
                  name="password"
                  type="password"
                  minLength={8}
                  value={form.password}
                  onChange={onChange}
                  autoComplete="new-password"
                  disabled={busy}
                />
              </label>

              <label className="login-field">
                <span>{t('common.confirmPassword')}</span>
                <input
                  required
                  name="password_confirm"
                  type="password"
                  minLength={8}
                  value={form.password_confirm}
                  onChange={onChange}
                  autoComplete="new-password"
                  disabled={busy}
                />
              </label>
            </div>

            {result.text && (
              <p
                className={`login-error ${
                  result.type === 'success' ? 'login-error--success' : ''
                }`}
              >
                {result.text}
              </p>
            )}

            <button className="login-submit" type="submit" disabled={busy}>
              {busy
                ? t('common.loading')
                : t('submitRegistration', 'Submit registration')}
            </button>

            <p className="login-footer">
              {t('auth.hasAccount')}{' '}
              <Link to="/login">{t('nav.signIn')}</Link>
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