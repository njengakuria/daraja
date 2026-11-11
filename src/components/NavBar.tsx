import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { LanguageSwitcher } from '@/components/LanguageSwitcher'
import { Logo } from '@/components/Logo'
import { useI18n } from '@/i18n/LanguageContext'
import { cn } from '@/lib/utils'

// The five primary destinations. FAQs, Contact and the legal pages live in
// the footer (and Contact doubles as the navbar call-to-action button).
const navLinks = [
  { to: '/', key: 'home' },
  { to: '/learn', key: 'learn' },
  { to: '/ask', key: 'ask' },
  { to: '/find-a-dentist', key: 'find' },
  { to: '/about', key: 'about' },
] as const

export function Navbar() {
  const { dict } = useI18n()
  const [open, setOpen] = useState(false)
  const location = useLocation()

  // Close the mobile menu whenever the route changes.
  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  // Close on Escape for keyboard users.
  useEffect(() => {
    if (!open) return
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ivory/95 backdrop-blur">
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6"
      >
        <Link to="/" aria-label="DARAJA — home" className="shrink-0">
          <Logo size="md" />
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                cn(
                  'rounded-full px-3.5 py-2 text-sm font-semibold transition-colors',
                  isActive
                    ? 'bg-deep-teal/10 text-deep-teal'
                    : 'text-muted hover:bg-deep-teal/5 hover:text-deep-teal',
                )
              }
            >
              {dict.pages[link.key]}
            </NavLink>
          ))}
        </div>

        {/* Desktop actions */}
        <div className="hidden items-center gap-3 md:flex">
          <LanguageSwitcher />
          <Button asChild size="sm">
            <Link to="/contact">{dict.pages.contact}</Link>
          </Button>
        </div>

        {/* Mobile actions */}
        <div className="flex items-center gap-2 md:hidden">
          <LanguageSwitcher />
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? dict.navbar.closeMenu : dict.navbar.openMenu}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-deep-teal transition-colors hover:bg-deep-teal/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/70"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu panel */}
      {open && (
        <div id="mobile-menu" className="border-t border-line bg-ivory md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 sm:px-6">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  cn(
                    'rounded-xl px-3 py-3 text-base font-semibold transition-colors',
                    isActive ? 'bg-deep-teal/10 text-deep-teal' : 'text-ink hover:bg-deep-teal/5',
                  )
                }
              >
                {dict.pages[link.key]}
              </NavLink>
            ))}
            <Button asChild className="mt-3">
              <Link to="/contact">{dict.pages.contact}</Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}