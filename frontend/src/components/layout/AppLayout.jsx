import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useAuth } from '../../context/AuthContext.jsx'
import { DASHBOARD_BY_ROLE } from '../../constants/auth.js'
import LanguageSwitcher from '../language/LanguageSwitcher.jsx'
import NotificationsPanel from './NotificationsPanel.jsx'
import '../../styles/dashboard.css'

const initials = (u) => {
  const f = (u.first_name || '').trim()[0] || (u.username || '?')[0]
  const l = (u.last_name || '').trim()[0] || ''
  return (f + l).toUpperCase()
}

const NAV_BY_ROLE = (t) => ({
  STUDENT: [
    { to: '/student', label: t('nav.dashboard'), end: true },
    { to: '/scholarships', label: t('nav.browse') },
    { to: '/student/applications', label: t('nav.myApplications') },
    { to: '/student/profile', label: t('nav.profile') },
  ],
  OFFICER: [
    { to: '/officer', label: t('nav.dashboard'), end: true },
    { to: '/officer/verifications', label: t('nav.verifications') },
    { to: '/officer/applications', label: t('nav.applications') },
  ],
  COMMITTEE: [
    { to: '/committee', label: t('nav.dashboard'), end: true },
    { to: '/committee/review', label: t('nav.review') },
  ],
  ADMIN: [
    { to: '/admin', label: t('nav.dashboard'), end: true },
    { to: '/admin/scholarships', label: t('nav.scholarships') },
    { to: '/officer/verifications', label: t('nav.verifications') },
    { to: '/committee/review', label: t('nav.review') },
  ],
})

export default function AppLayout({ children }) {
  const { t } = useTranslation()
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => { setMenuOpen(false) }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const links = user ? NAV_BY_ROLE(t)[user.role] || [] : []
  const home = user ? DASHBOARD_BY_ROLE[user.role] || '/' : '/'

  return (
    <div className="app-shell">
      <header className="app-topbar">
        <div className="app-topbar__inner">
          <Link className="app-topbar__brand" to={home}>
            <span className="app-topbar__logo">KU</span>
            <span className="app-topbar__brand-name">{t('brand')}</span>
          </Link>

          <nav className="app-topbar__nav">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.end}
                className={({ isActive }) =>
                  `app-topbar__link${isActive ? ' app-topbar__link--active' : ''}`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>

          <div className="app-topbar__actions">
            <LanguageSwitcher compact />

            {user ? (
              <>
                <Link
                  to="/settings/password"
                  className="app-topbar__link"
                  title={t('password.title')}
                  aria-label={t('password.title')}
                >
                  ⚙️
                </Link>
                <NotificationsPanel />
                <div
                  title={user.username}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 10,
                    padding: '4px 12px 4px 4px',
                    background: 'rgba(255,255,255,.08)',
                    borderRadius: 999,
                  }}
                >
                  <span
                    style={{
                      width: 32, height: 32,
                      borderRadius: '50%',
                      background: 'linear-gradient(135deg, #c9a227, #a8861a)',
                      color: '#0a1f44',
                      display: 'grid', placeItems: 'center',
                      fontWeight: 700, fontSize: 13,
                    }}
                  >
                    {initials(user)}
                  </span>
                  <span style={{ color: '#fff', fontSize: 13, fontWeight: 500 }}>
                    {user.first_name || user.username}
                  </span>
                </div>
                <button
                  className="app-btn app-btn--ghost"
                  style={{ color: 'rgba(255,255,255,.75)', borderColor: 'rgba(255,255,255,.18)' }}
                  onClick={() => { logout(); navigate('/') }}
                >
                  {t('nav.signOut')}
                </button>
              </>
            ) : (
              <Link className="app-btn app-btn--gold" to="/login">
                {t('nav.signIn')}
              </Link>
            )}

            <button
              className="app-topbar__toggle"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>
      </header>

      <div className={`app-mobile-nav${menuOpen ? ' app-mobile-nav--open' : ''}`}>
        {links.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            end={l.end}
            className={({ isActive }) => (isActive ? 'active' : '')}
            onClick={() => setMenuOpen(false)}
          >
            {l.label}
          </NavLink>
        ))}
      </div>

      <main className="app-main">
        <div className="app-container">
          {children}
        </div>
      </main>
    </div>
  )
}