
import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { navigationLinks } from '../../data/navigation.js'
import PageContainer from './PageContainer.jsx'

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  function closeMenu() {
    setIsMenuOpen(false)
  }

  useEffect(() => {
    function updateHeader() {
      setIsScrolled(window.scrollY > 24)
    }

    updateHeader()
    window.addEventListener('scroll', updateHeader, { passive: true })

    return () => window.removeEventListener('scroll', updateHeader)
  }, [])

  useEffect(() => {
    function closeMenuOnEscape(event) {
      if (event.key === 'Escape') {
        closeMenu()
      }
    }

    window.addEventListener('keydown', closeMenuOnEscape)

    return () => window.removeEventListener('keydown', closeMenuOnEscape)
  }, [])

  return (
    <header className={`site-header${isScrolled ? ' is-scrolled' : ''}`}>
      <PageContainer className="header-inner">

        <Link className="wordmark" to="/" aria-label="Aurelius Motors home">
          <span className="wordmark-name">Aurelius</span>
          <span className="wordmark-caption">MOTORS</span>
        </Link>

        <button
          className="menu-toggle glass-control"
          type="button"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMenuOpen}
          aria-controls="primary-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>

        <nav
          className={`primary-navigation glass-navigation${isMenuOpen ? ' is-open' : ''}`}
          id="primary-navigation"
          aria-label="Primary navigation"
        >
          {navigationLinks.map((link) => (
            <NavLink
              key={link.label}
              to={link.href}
              onClick={closeMenu}
              end={link.href === '/'}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <Link
          className="header-enquiry glass-button"
          to="/collection"
          onClick={closeMenu}
        >
          Explore Collection <span aria-hidden="true">↗</span>
        </Link>

      </PageContainer>
    </header>
  )
}

export default Header
