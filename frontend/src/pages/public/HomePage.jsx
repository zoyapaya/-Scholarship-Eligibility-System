import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useAuth } from '../../context/AuthContext.jsx'
import { DASHBOARD_BY_ROLE } from '../../constants/auth.js'
import heroImage from '../../assets/pic33.jpeg'
import './HomePage.css'

/* ============================================================
   Tiny inline SVG icons (no new dependencies)
   ============================================================ */
const svgBase = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}
const IconCheck    = (p) => (<svg {...svgBase} {...p}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>)
const IconArrow    = (p) => (<svg {...svgBase} {...p}><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>)
const IconCap      = (p) => (<svg {...svgBase} {...p}><path d="M22 10 12 5 2 10l10 5 10-5Z"/><path d="M6 12v5c0 1.66 2.69 3 6 3s6-1.34 6-3v-5"/></svg>)
const IconUsers    = (p) => (<svg {...svgBase} {...p}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>)
const IconAward    = (p) => (<svg {...svgBase} {...p}><circle cx="12" cy="8" r="6"/><path d="m9 13-2 9 5-3 5 3-2-9"/></svg>)
const IconShield   = (p) => (<svg {...svgBase} {...p}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></svg>)
const IconMenu     = (p) => (<svg {...svgBase} {...p}><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>)
const IconClose    = (p) => (<svg {...svgBase} {...p}><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>)

/* ============================================================
   Hooks
   ============================================================ */
function useReveal() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      if (el) el.classList.add('is-visible')
      return
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('is-visible')
          obs.unobserve(el)
        }
      },
      { threshold: 0.15 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return ref
}

function useCountUp(target, duration = 1600) {
  const [value, setValue] = useState(0)
  const ref = useRef(null)
  const started = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (typeof IntersectionObserver === 'undefined') {
      setValue(target)
      return
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started.current) return
        started.current = true
        const start = performance.now()
        const tick = (now) => {
          const p = Math.min((now - start) / duration, 1)
          const eased = 1 - Math.pow(1 - p, 3)
          setValue(Math.round(target * eased))
          if (p < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      },
      { threshold: 0.3 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [target, duration])

  return [ref, value]
}

/* ============================================================
   Page
   ============================================================ */
const languageOptions = [
  { code: 'en', label: 'English' },
  { code: 'fa', label: 'دری' },
  { code: 'ps', label: 'پښتو' },
]

const STAT_KEYS = [
  { key: 'scholarships', value: 24,   Icon: IconCap },
  { key: 'students',     value: 3500, Icon: IconUsers },
  { key: 'applications', value: 1200, Icon: IconCheck },
  { key: 'awards',       value: 850,  Icon: IconAward },
]

const PROCESS_KEYS = ['register', 'verify', 'apply', 'decision']
const FEATURE_KEYS = ['eligible', 'review', 'notified']

export default function HomePage() {
  const { t, i18n } = useTranslation()
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const language = i18n.resolvedLanguage || 'en'
  const isRtl = language === 'fa' || language === 'ps'

  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  /* Keep your original RTL/lang effect exactly */
  useEffect(() => {
    document.documentElement.lang = language
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr'
  }, [isRtl, language])

  /* Sticky navbar shadow */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* Lock body scroll while mobile menu is open */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const dashboardHref = user ? (DASHBOARD_BY_ROLE[user.role] || '/') : '/register'

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const closeMenu = () => setMenuOpen(false)

  /* Section reveal refs (top-level, so hooks aren't inside loops) */
  const revealHeroL   = useReveal()
  const revealHeroR   = useReveal()
  const revealStats   = useReveal()
  const revealFeat    = useReveal()
  const revealProcess = useReveal()
  const revealCta     = useReveal()

  return (
    <div className="hp">
      {/* ================= NAVBAR ================= */}
      <header className={`hp-nav${scrolled ? ' hp-nav--scrolled' : ''}`}>
        <div className="hp-container hp-nav__inner">
          <Link to="/" className="hp-nav__brand" aria-label="Kabul University home">
            <div className="hp-nav__logo">KU</div>
            <div className="hp-nav__brand-text">
              <span className="hp-nav__brand-name">{t('brand')}</span>
              <span className="hp-nav__brand-sub">Scholarship Portal</span>
            </div>
          </Link>

          <nav className="hp-nav__links" aria-label={t('navigation')}>
            <a className="hp-nav__link" href="#top">{t('nav.home', { defaultValue: 'Home' })}</a>
            <a className="hp-nav__link" href="#scholarships">{t('nav.scholarships')}</a>
            <a className="hp-nav__link" href="#process">{t('nav.process')}</a>
            <a className="hp-nav__link" href="#support">{t('nav.support')}</a>
          </nav>

          <div className="hp-nav__actions">
            <label>
              <span className="hp-sr-only">{t('language')}</span>
              <select
                className="hp-lang"
                value={language}
                onChange={(e) => i18n.changeLanguage(e.target.value)}
                aria-label={t('language')}
              >
                {languageOptions.map((o) => (
                  <option key={o.code} value={o.code}>{o.label}</option>
                ))}
              </select>
            </label>

            {user ? (
              <>
                <Link className="hp-btn hp-btn--primary" to={dashboardHref}>
                  {t('dashboard') || 'Dashboard'}
                </Link>
                <button className="hp-btn hp-btn--ghost" onClick={handleLogout}>
                  {t('logout') || 'Sign out'}
                </button>
              </>
            ) : (
              <>
                <Link className="hp-btn hp-btn--ghost" to="/login">{t('login')}</Link>
                <Link className="hp-btn hp-btn--primary" to="/register">{t('register')}</Link>
              </>
            )}

            <button
              className="hp-nav__toggle"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <IconClose width={22} height={22} /> : <IconMenu width={22} height={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div className={`hp-mobile-menu${menuOpen ? ' hp-mobile-menu--open' : ''}`}>
        <a href="#top"          onClick={closeMenu}>{t('nav.home', { defaultValue: 'Home' })}</a>
        <a href="#scholarships" onClick={closeMenu}>{t('nav.scholarships')}</a>
        <a href="#process"      onClick={closeMenu}>{t('nav.process')}</a>
        <a href="#support"      onClick={closeMenu}>{t('nav.support')}</a>
        {user ? (
          <>
            <Link className="hp-btn hp-btn--primary" to={dashboardHref} onClick={closeMenu}>
              {t('dashboard') || 'Dashboard'}
            </Link>
            <button className="hp-btn hp-btn--ghost" onClick={() => { handleLogout(); closeMenu() }}>
              {t('logout') || 'Sign out'}
            </button>
          </>
        ) : (
          <>
            <Link className="hp-btn hp-btn--ghost" to="/login" onClick={closeMenu}>{t('login')}</Link>
            <Link className="hp-btn hp-btn--primary" to="/register" onClick={closeMenu}>{t('register')}</Link>
          </>
        )}
      </div>

      <main>
        {/* ================= HERO ================= */}
        <section className="hp-hero" id="top">
          <div className="hp-container hp-hero__grid">
            <div className="hp-reveal" ref={revealHeroL}>
              <span className="hp-hero__eyebrow">{t('eyebrow')}</span>
              <h1>{t('hero.title')}</h1>
              <p className="hp-hero__desc">{t('hero.description')}</p>

              <div className="hp-hero__actions">
                <Link
                  className="hp-btn hp-btn--gold hp-btn--lg"
                  to={user ? dashboardHref : '/register'}
                >
                  {t('hero.apply')} <IconArrow width={18} height={18} />
                </Link>
                <a className="hp-btn hp-btn--ghost hp-btn--lg" href="#process">
                  {t('hero.howItWorks')}
                </a>
              </div>

              <p className="hp-hero__note">
                <IconCheck width={16} height={16} />
                {t('hero.verificationNote')}
              </p>
            </div>

            <div className="hp-hero__visual hp-reveal" ref={revealHeroR}>
              <div className="hp-hero__image-frame">
                <img src={heroImage} alt="" loading="eager" />
              </div>
              <div className="hp-hero__badge hp-hero__badge--1">
                <IconShield width={24} height={24} />
                <div>
                  <strong>{t('status.label')}</strong>
                  <span>{t('status.title')}</span>
                </div>
              </div>
              <div className="hp-hero__badge hp-hero__badge--2">
                <IconAward width={24} height={24} />
                <div>
                  <strong>{t('stats.awards', { defaultValue: 'Successful Awards' })}</strong>
                  <span>2026</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= STATS ================= */}
        <section className="hp-stats">
          <div className="hp-container">
            <div className="hp-reveal" ref={revealStats}>
              <div className="hp-stats__grid">
                {STAT_KEYS.map(({ key, value, Icon }) => (
                  <StatCard key={key} Icon={Icon} value={value} label={t(`stats.${key}`)} />
                ))}
              </div>
              <p className="hp-stats__note">
                {t('stats.note', {
                  defaultValue: 'Sample statistics — live figures will appear once connected to the institutional database.',
                })}
              </p>
            </div>
          </div>
        </section>

        {/* ================= FEATURES / SCHOLARSHIPS ================= */}
        <section className="hp-section" id="scholarships">
          <div className="hp-container">
            <div className="hp-section-head hp-reveal" ref={revealFeat}>
              <span className="hp-section-head__eyebrow">{t('opportunities.label')}</span>
              <h2>{t('opportunities.title')}</h2>
              <p>{t('opportunities.description')}</p>
            </div>

            <div className="hp-features__grid">
              {FEATURE_KEYS.map((key, i) => (
                <FeatureCard
                  key={key}
                  num={String(i + 1).padStart(2, '0')}
                  title={t(`features.${key}.title`)}
                  body={t(`features.${key}.description`)}
                />
              ))}
            </div>

            {/* If your ScholarshipListPage route is different, edit "to" below */}
            <div className="hp-features__cta">
              <Link className="hp-btn hp-btn--primary hp-btn--lg" to="/scholarships">
                {t('opportunities.cta', { defaultValue: 'Explore All Scholarships' })}
                {' '}<IconArrow width={18} height={18} />
              </Link>
            </div>
          </div>
        </section>

        {/* ================= PROCESS ================= */}
        <section className="hp-section hp-section--alt" id="process">
          <div className="hp-container">
            <div className="hp-section-head hp-reveal" ref={revealProcess}>
              <span className="hp-section-head__eyebrow">{t('process.label')}</span>
              <h2>{t('process.title')}</h2>
            </div>

            <ol className="hp-process__list">
              {PROCESS_KEYS.map((key, i) => (
                <li key={key} className="hp-step">
                  <div className="hp-step__num">{String(i + 1).padStart(2, '0')}</div>
                  <h3>{t(`process.steps.${key}.title`)}</h3>
                  <p>{t(`process.steps.${key}.description`)}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ================= CTA ================= */}
        <section className="hp-cta">
          <div className="hp-cta__decor hp-cta__decor--1" />
          <div className="hp-cta__decor hp-cta__decor--2" />
          <div className="hp-container hp-cta__inner hp-reveal" ref={revealCta}>
            <h2>
              {t('cta.title', { defaultValue: 'Your Academic Future Starts Here' })}
            </h2>
            <p>
              {t('cta.description', {
                defaultValue: 'Take the next step toward achieving your educational dreams.',
              })}
            </p>
            <Link className="hp-btn hp-btn--gold hp-btn--lg" to={user ? dashboardHref : '/register'}>
              {user ? (t('dashboard') || 'Go to Dashboard') : t('register')}
              {' '}<IconArrow width={18} height={18} />
            </Link>
          </div>
        </section>

        {/* ================= FOOTER ================= */}
        <footer className="hp-footer" id="support">
          <div className="hp-container">
            <div className="hp-footer__grid">
              <div>
                <div className="hp-footer__brand">
                  <div className="hp-footer__logo">KU</div>
                  <div>
                    <div className="hp-footer__brand-name">{t('brand')}</div>
                    <div className="hp-footer__brand-sub">Scholarship Portal</div>
                  </div>
                </div>
                <p className="hp-footer__about">
                  {t('footer')}
                </p>
              </div>

              <div>
                <h4>{t('footer.quickLinks', { defaultValue: 'Quick Links' })}</h4>
                <ul>
                  <li><a href="#top">{t('nav.home', { defaultValue: 'Home' })}</a></li>
                  <li><a href="#scholarships">{t('nav.scholarships')}</a></li>
                  <li><a href="#process">{t('nav.process')}</a></li>
                  <li><a href="#support">{t('nav.support')}</a></li>
                </ul>
              </div>

              <div>
                <h4>{t('footer.account', { defaultValue: 'Account' })}</h4>
                <ul>
                  {user ? (
                    <>
                      <li><Link to={dashboardHref}>{t('dashboard') || 'Dashboard'}</Link></li>
                      <li><button
                        onClick={handleLogout}
                        style={{
                          background: 'none', border: 'none', padding: 0,
                          color: 'rgba(255,255,255,.65)', cursor: 'pointer',
                          fontSize: 14, fontFamily: 'inherit',
                        }}
                      >{t('logout') || 'Sign out'}</button></li>
                    </>
                  ) : (
                    <>
                      <li><Link to="/login">{t('login')}</Link></li>
                      <li><Link to="/register">{t('register')}</Link></li>
                    </>
                  )}
                </ul>
              </div>
            </div>

            <div className="hp-footer__bottom">
              <span>{t('copyright')}</span>
            </div>
          </div>
        </footer>
      </main>
    </div>
  )
}

/* ============================================================
   Small presentational sub-components
   ============================================================ */
function StatCard({ Icon, value, label }) {
  const [ref, count] = useCountUp(value)
  return (
    <div className="hp-stat">
      <div className="hp-stat__icon">
        <Icon width={24} height={24} />
      </div>
      <div className="hp-stat__value" ref={ref}>
        {count.toLocaleString()}+
      </div>
      <div className="hp-stat__label">{label}</div>
    </div>
  )
}

function FeatureCard({ num, title, body }) {
  const ref = useReveal()
  return (
    <article className="hp-feature hp-reveal" ref={ref}>
      <div className="hp-feature__num">{num}</div>
      <h3>{title}</h3>
      <p>{body}</p>
    </article>
  )
}