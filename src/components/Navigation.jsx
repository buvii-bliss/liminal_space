import { useEffect, useState } from 'react'
import logoDark from '../assets/img/logo.png'
import logoLight from '../assets/img/logo2.png'

const links = [
  ['Home', '#home'],
  ['Projects', '#projects'],
  ['About', '#about'],
  ['Services', '#services'],
  ['Contact', '#contact'],
]

function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [activeHref, setActiveHref] = useState('#home')

  useEffect(() => {
    const sections = links
      .map(([, href]) => ({ href, element: document.querySelector(href) }))
      .filter(({ element }) => element)
    let frameId = 0

    const updateActiveLink = () => {
      if (frameId) cancelAnimationFrame(frameId)
      frameId = requestAnimationFrame(() => {
        frameId = 0
        const activationLine = window.innerHeight * 0.45
        const currentSection = sections.reduce((closest, section) => {
          const bounds = section.element.getBoundingClientRect()
          const distance = bounds.top > activationLine
            ? bounds.top - activationLine
            : bounds.bottom < activationLine
              ? activationLine - bounds.bottom
              : 0
          return distance < closest.distance ? { ...section, distance } : closest
        }, { distance: Infinity })

        if (currentSection.href) setActiveHref(currentSection.href)
      })
    }

    window.addEventListener('scroll', updateActiveLink, { passive: true })
    window.addEventListener('resize', updateActiveLink)
    updateActiveLink()

    return () => {
      cancelAnimationFrame(frameId)
      window.removeEventListener('scroll', updateActiveLink)
      window.removeEventListener('resize', updateActiveLink)
    }
  }, [])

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
        <a
          className="brand"
          href="#home"
          aria-label="Liminal Spaces home"
          onClick={() => {
            setActiveHref('#home')
            closeMenu()
          }}
        >
          <img className="brand-logo brand-logo-light" src={logoLight} alt="" />
          <img className="brand-logo brand-logo-dark" src={logoDark} alt="" />
          <span className="sr-only">Liminal Spaces</span>
        </a>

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
              <a
                aria-current={activeHref === href ? 'location' : undefined}
                className={activeHref === href ? 'is-active' : undefined}
                key={href}
                href={href}
                onClick={() => {
                  setActiveHref(href)
                  closeMenu()
                }}
              >
                {label}
              </a>
            ))}
          </div>
          <a
            className="nav-cta"
            href="#contact"
            onClick={() => {
              setActiveHref('#contact')
              closeMenu()
            }}
          >
            Let&apos;s Talk <span aria-hidden="true">↗</span>
          </a>
        </div>
      </nav>
    </header>
  )
}

export default Navigation
