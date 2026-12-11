import { useEffect, useState } from 'react'
import { profile, navLinks } from '../data/content.js'
import { IconMenu } from './Icons.jsx'
import Magnet from './Magnet.jsx'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    let raf = 0
    const updateScroll = () => {
      raf = 0
      const y = window.scrollY
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      setScrolled(y > 24)
      setProgress(Math.min(1, Math.max(0, y / max)))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(updateScroll)
    }
    updateScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      if (raf) cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    if (!mobileOpen) return
    const onKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [mobileOpen])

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
            {allLinks.map((link) => {
              const anchor = (
                <a
                  href={link.href}
                  className={`${link.cta ? 'nav-cta' : ''} ${active === link.href.slice(1) ? 'active' : ''}`}
                >
                  {link.label}
                </a>
              )
              return (
                <li key={link.href}>
                  {link.cta ? (
                    <Magnet strength={0.18} padding={20}>
                      {anchor}
                    </Magnet>
                  ) : (
                    anchor
                  )}
                </li>
              )
            })}
          </ul>
          <button
            className="nav-toggle"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            <IconMenu />
          </button>
        </div>
        <div
          className="nav-progress"
          style={{ transform: `scaleX(${progress.toFixed(4)})` }}
          aria-hidden="true"
        />
      </nav>

      <div className={`mobile-panel ${mobileOpen ? 'open' : ''}`} aria-hidden={!mobileOpen}>
        {[...navLinks, { href: '#certifications', label: 'Certifications' }, { href: '#contact', label: 'Contact' }].map(
          (link, i) => (
            <a
              key={link.href}
              href={link.href}
              style={{ transitionDelay: mobileOpen ? `${i * 45}ms` : '0ms' }}
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </a>
          )
        )}
      </div>
    </>
  )
}
