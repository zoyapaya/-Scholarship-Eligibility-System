import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import AppLayout from '../../components/layout/AppLayout.jsx'
import { authApi } from '../../api/authApi.js'

export default function ChangePasswordPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    old_password: '',
    new_password: '',
    new_password_confirm: '',
  })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [busy, setBusy] = useState(false)

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const onSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    setBusy(true)
    try {
      await authApi.changePassword(form)
      setSuccess(t('password.success'))
      setForm({ old_password: '', new_password: '', new_password_confirm: '' })
    } catch (err) {
      const d = err?.response?.data
      if (!d) {
        setError(t('errors.somethingWrong'))
      } else if (typeof d === 'string') {
        setError(d)
      } else {
        const msgs = Object.values(d).flat().join(' ')
        setError(msgs)
      }
    } finally {
      setBusy(false)
    }
  }

  return (
    <AppLayout>
      <div className="page-header">
        <h1>{t('password.title')}</h1>
        <p>{t('password.subtitle')}</p>
      </div>

      <div className="card" style={{ maxWidth: 500 }}>
        <form className="card-body" onSubmit={onSubmit}>
          <label>
            {t('password.current')}
            <input
              type="password"
              name="old_password"
              value={form.old_password}
              onChange={onChange}
              required
              autoComplete="current-password"
            />
          </label>

          <label style={{ marginTop: 12 }}>
            {t('password.new')}
            <input
              type="password"
              name="new_password"
              value={form.new_password}
              onChange={onChange}
              required
              minLength={8}
              autoComplete="new-password"
            />
          </label>

          <label style={{ marginTop: 12 }}>
            {t('password.confirm')}
            <input
              type="password"
              name="new_password_confirm"
              value={form.new_password_confirm}
              onChange={onChange}
              required
              minLength={8}
              autoComplete="new-password"
            />
          </label>

          {error && <p className="form-result error">{error}</p>}
          {success && <p className="form-result success">{success}</p>}

          <div style={{ display: 'flex', gap: 8, marginTop: 20 }}>
            <button className="button button-primary" disabled={busy}>
              {busy ? t('common.loading') : t('btn.save')}
            </button>
            <button
              type="button"
              className="button button-quiet"
              onClick={() => navigate(-1)}
            >
              {t('btn.cancel')}
            </button>
          </div>
        </form>
      </div>
    </AppLayout>
  )
}