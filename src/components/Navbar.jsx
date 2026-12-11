import { useEffect, useState } from 'react'
import { profile, navLinks } from '../data/content.js'
import { IconMenu } from './Icons.jsx'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const ids = ['home', ...navLinks.map((l) => l.href.slice(1)), 'contact']
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -45% 0px' }
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  const allLinks = [...navLinks, { href: '#contact', label: 'Contact', cta: true }]

  return (
    <>
      <nav className={`nav ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-inner">
          <a href="#home" className="nav-mark">
            <span className="dot" />
            {profile.initials}
          </a>
          <ul className="nav-links">
            {allLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`${link.cta ? 'nav-cta' : ''} ${active === link.href.slice(1) ? 'active' : ''}`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <button
            className="nav-toggle"
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            <IconMenu />
          </button>
        </div>
      </nav>

      <div className={`mobile-panel ${mobileOpen ? 'open' : ''}`}>
        {[...navLinks, { href: '#certifications', label: 'Certifications' }, { href: '#contact', label: 'Contact' }].map(
          (link) => (
            <a key={link.href} href={link.href} onClick={() => setMobileOpen(false)}>
              {link.label}
            </a>
          )
        )}
      </div>
    </>
  )
}
