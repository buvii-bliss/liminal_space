import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import logoDark from '../assets/img/logo.png'
import logoLight from '../assets/img/logo2.png'

const links = [
  ['Home', '/'],
  ['Projects', '/projects'],
  ['Studio', '/studio'],
  ['Team', '/team'],
  ['Services', '/services'],
  ['Contact', '/contact'],
]

function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    if (!isOpen) return undefined

    const previousOverflow = document.body.style.overflow
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setIsOpen(false)
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', closeOnEscape)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [isOpen])

  const closeMenu = () => setIsOpen(false)

  return (
    <header className={`site-header${isOpen ? ' menu-open' : ''}`}>
      <nav className="nav-shell mx-auto flex w-full max-w-[1440px]" aria-label="Main navigation">
        <Link
          className="brand"
          to="/"
          aria-label="SKDA Architects home"
          onClick={closeMenu}
        >
          <img className="brand-logo brand-logo-light" src={logoLight} alt="" />
          <img className="brand-logo brand-logo-dark" src={logoDark} alt="" />
          <span className="sr-only">SKDA Architects</span>
        </Link>

        <button
          className={`menu-toggle${isOpen ? ' is-open' : ''}`}
          type="button"
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isOpen}
          aria-controls="primary-navigation"
          onClick={() => setIsOpen((open) => !open)}
        >
          <span />
          <span />
        </button>

        <div id="primary-navigation" className={`nav-content${isOpen ? ' is-open' : ''}`}>
          <div className="nav-links">
            {links.map(([label, href]) => (
              <Link
                aria-current={pathname === href || (href !== '/' && pathname.startsWith(`${href}/`)) ? 'page' : undefined}
                className={pathname === href || (href !== '/' && pathname.startsWith(`${href}/`)) ? 'is-active' : undefined}
                key={href}
                to={href}
                onClick={closeMenu}
              >
                {label}
              </Link>
            ))}
          </div>
          <Link
            className="nav-cta"
            to="/contact"
            onClick={closeMenu}
          >
            Let&apos;s Talk <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </nav>
    </header>
  )
}

export default Navigation
