import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import { Footer } from '@/components/Footer'
import { Navbar } from '@/components/NavBar'

// Sends the browser back to the top whenever the route changes —
// without it, navigating from a long page starts you mid-scroll.
function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

// The shared frame around every page: navbar on top, footer at the
// bottom, and the current page rendered in between by <Outlet />.
export function SiteLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <Navbar />
      <div className="flex-1">
        <Outlet />
      </div>
      <Footer />
    </div>
  )
}