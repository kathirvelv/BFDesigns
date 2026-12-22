import React, { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, Phone, X, MapPin } from 'lucide-react'
import { Logo } from './Logo'
import { NAV_LINKS, SALON_INFO } from '../data/salonData'

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close mobile drawer on route change
  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  // Lock body scroll and listen for Escape while drawer is open
  useEffect(() => {
    if (!menuOpen) return
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = originalOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [menuOpen])

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          scrolled
            ? 'bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#E4DDD4] shadow-[0_8px_30px_-24px_rgba(26,22,20,0.45)]'
            : 'bg-[#FAF8F5]/90 backdrop-blur-sm border-b border-[#E4DDD4]/75'
        }`}
      >
        <div className="container-editorial">
          <div className="h-[78px] flex items-center justify-between gap-4 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center">
            {/* Brand Logo */}
            <Link
              to="/"
              className="inline-flex items-center justify-self-start focus-visible:rounded-md"
              aria-label="BFDesigns Hair Studio — Home"
            >
              <Logo variant="dark" size="md" />
            </Link>

            {/* Centered Desktop Navigation */}
            <nav
              aria-label="Primary navigation"
              className="hidden lg:flex items-center justify-center gap-8"
            >
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `relative py-2 text-[0.78rem] font-semibold uppercase tracking-[0.14em] whitespace-nowrap shrink-0 transition-colors duration-200 ${
                      isActive
                        ? 'text-[#1A1614] after:scale-x-100'
                        : 'text-[#625850] hover:text-[#1A1614] after:scale-x-0 hover:after:scale-x-100'
                    } after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0.5 after:h-[1.5px] after:bg-[#9E7B56] after:origin-center after:transition-transform after:duration-250`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center justify-self-end gap-3">
              <a
                href={SALON_INFO.phoneHref}
                className="hidden xl:inline-flex items-center gap-2 text-[0.8rem] font-medium text-[#1A1614] hover:text-[#7B5C3B] whitespace-nowrap shrink-0 transition-colors"
                aria-label={`Call BFDesigns at ${SALON_INFO.phoneDisplay}`}
              >
                <Phone className="w-3.5 h-3.5 text-[#7B5C3B]" aria-hidden="true" />
                <span>{SALON_INFO.phoneDisplay}</span>
              </a>

              <Link
                to="/book"
                className="hidden sm:inline-flex items-center justify-center min-h-[42px] px-5 rounded-full bg-[#1A1614] text-[#FAF8F5] text-[0.72rem] font-semibold uppercase tracking-[0.13em] whitespace-nowrap shrink-0 hover:bg-[#7B5C3B] transition-colors duration-200"
              >
                Book Visit
              </Link>

              {/* Mobile / Tablet Hamburger Toggle */}
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-expanded={menuOpen}
                aria-controls="mobile-navigation-drawer"
                aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#E4DDD4] bg-[#FAF8F5] text-[#1A1614] hover:border-[#9E7B56] transition-colors shrink-0"
              >
                {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Backdrop & Panel */}
      <div
        className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-300 ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden={!menuOpen}
      >
        <div
          className="absolute inset-0 bg-[#1A1614]/55 backdrop-blur-[2px]"
          onClick={() => setMenuOpen(false)}
        />

        <aside
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className={`absolute top-0 right-0 bottom-0 w-full max-w-[360px] bg-[#FAF8F5] border-l border-[#E4DDD4] flex flex-col shadow-2xl transition-transform duration-300 ease-out ${
            menuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="h-[78px] px-5 flex items-center justify-between border-b border-[#E4DDD4] shrink-0">
            <Link to="/" onClick={() => setMenuOpen(false)}>
              <Logo variant="dark" size="sm" />
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#E4DDD4] text-[#1A1614] hover:border-[#9E7B56] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav
            aria-label="Mobile primary navigation"
            className="flex-1 overflow-y-auto px-6 py-6 flex flex-col"
          >
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `py-4 border-b border-[#E4DDD4]/80 font-serif text-[1.75rem] leading-tight flex items-center justify-between transition-colors ${
                    isActive
                      ? 'text-[#7B5C3B] font-semibold'
                      : 'text-[#1A1614] hover:text-[#7B5C3B]'
                  }`
                }
              >
                <span>{link.label}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#B8966E]" aria-hidden="true" />
              </NavLink>
            ))}

            <div className="mt-auto pt-8 space-y-4">
              <Link
                to="/book"
                className="btn-primary w-full"
                onClick={() => setMenuOpen(false)}
              >
                Request Appointment
              </Link>

              <a
                href={SALON_INFO.phoneHref}
                className="flex items-center gap-3 p-3.5 rounded-2xl bg-[#F2EDE6] text-[#1A1614] hover:bg-[#EAE2D7] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#7B5C3B] shrink-0" aria-hidden="true" />
                <span className="text-sm font-medium">{SALON_INFO.phoneDisplay}</span>
              </a>

              <a
                href={SALON_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 px-1 text-xs text-[#625850] hover:text-[#1A1614] transition-colors leading-relaxed"
              >
                <MapPin className="w-4 h-4 text-[#7B5C3B] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{SALON_INFO.fullAddress}</span>
              </a>
            </div>
          </nav>
        </aside>
      </div>
    </>
  )
}
