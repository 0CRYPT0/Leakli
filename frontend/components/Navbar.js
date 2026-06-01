import { useState, useEffect } from 'react'
import Btn from './ui/Btn'

export default function Navbar({ dark, onToggleDark }) {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 701px)')
    const handler = (e) => { if (e.matches) setMenuOpen(false) }
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  const close = () => setMenuOpen(false)

  return (
    <header className="lk-navbar">
      <div className="lk-container">
        <nav className="lk-navbar__inner">
          <span className="glitch lk-navbar__logo" data-text="leakli">leakli</span>
          <div className="lk-navbar__links">
            <a href="#how-it-works" className="lk-navbar__link">How it works</a>
            <a href="#pricing" className="lk-navbar__link">Pricing</a>
          </div>
          <div className="lk-navbar__actions">
            <Btn variant="ghost" size="icon-sm" onClick={onToggleDark} aria-label="Toggle theme" style={{ width: 42, height: 42, padding: 0 }}>
              <i className={'ph ' + (dark ? 'ph-sun' : 'ph-moon')} style={{ fontSize: 22 }} />
            </Btn>
            <span className="lk-navbar__auth">
              <Btn variant="outline" size="default">Sign in</Btn>
              <Btn variant="outline" size="default">Sign up</Btn>
            </span>
            <button
              className="lk-navbar__burger"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(o => !o)}
            >
              <span className={'lk-burger-icon' + (menuOpen ? ' lk-burger-icon--open' : '')}>
                <span /><span /><span />
              </span>
            </button>
          </div>
        </nav>
      </div>
      <div className={'lk-mobile-menu' + (menuOpen ? ' lk-mobile-menu--open' : '')} aria-hidden={!menuOpen}>
        <div className="lk-mobile-menu__inner">
          <a href="#how-it-works" className="lk-mobile-menu__link" onClick={close}>How it works</a>
          <a href="#pricing" className="lk-mobile-menu__link" onClick={close}>Pricing</a>
          <div className="lk-mobile-menu__sep" />
          <div className="lk-mobile-menu__auth">
            <Btn variant="outline" size="default" style={{ flex: 1 }} onClick={close}>Sign in</Btn>
            <Btn variant="default" size="default" style={{ flex: 1 }} onClick={close}>Sign up</Btn>
          </div>
        </div>
      </div>
    </header>
  )
}
