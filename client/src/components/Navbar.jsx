import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import './Navbar.css'

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '#services' },
  { label: 'About Us', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => { setMobileOpen(false) }, [location])

  const handleNavClick = (href) => {
    setMobileOpen(false)
    if (href.startsWith('#')) {
      const el = document.querySelector(href)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
      <div className="navbar__inner container">
        {/* Logo */}
        <Link to="/" className="navbar__logo">
          <span className="logo-tax">TAX</span>
          <span className="logo-safar">safar</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="navbar__links">
          {navLinks.map(link => (
            <a
              key={link.label}
              href={link.href}
              className="navbar__link"
              onClick={() => handleNavClick(link.href)}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="navbar__actions">
          <Link to="/login" className="btn btn-ghost btn-sm">Login</Link>
          <Link to="/login" className="btn btn-primary btn-sm">Get Started</Link>
        </div>

        {/* Hamburger */}
        <button
          className={`hamburger${mobileOpen ? ' hamburger--open' : ''}`}
          onClick={() => setMobileOpen(v => !v)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </div>

      {/* Mobile Drawer */}
      <div className={`mobile-menu${mobileOpen ? ' mobile-menu--open' : ''}`}>
        <nav className="mobile-menu__links">
          {navLinks.map(link => (
            <a
              key={link.label}
              href={link.href}
              className="mobile-menu__link"
              onClick={() => handleNavClick(link.href)}
            >
              {link.label}
            </a>
          ))}
          <div className="mobile-menu__actions">
            <Link to="/login" className="btn btn-outline" style={{ width: '100%', justifyContent: 'center' }}>Login</Link>
            <Link to="/login" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>Get Started</Link>
          </div>
        </nav>
      </div>
    </header>
  )
}
