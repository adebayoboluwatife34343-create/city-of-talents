import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { LogOut, Menu, X } from 'lucide-react'
import { Logo, LinkButton } from './ui'
import { useAuth } from '../lib/auth'

export function Layout() {
  const { user, signOut } = useAuth()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const loc = useLocation()
  const nav = useNavigate()
  const dark = !(loc.pathname.startsWith('/learn') || /^\/certificates\/.+/.test(loc.pathname) || !['/', '/courses', '/dashboard', '/certificates', '/profile'].includes(loc.pathname) && !loc.pathname.startsWith('/courses/'))

  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 24)
    f(); window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  useEffect(() => { setOpen(false); window.scrollTo({ top: 0 }) }, [loc.pathname])

  const links = [
    { to: '/courses', label: 'Courses' },
    ...(user ? [{ to: '/dashboard', label: 'Dashboard' }, { to: '/certificates', label: 'Certificates' }, { to: '/profile', label: 'Profile' }] : []),
  ]
  const solid = scrolled || open
  const lightText = dark && !solid

  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2">Skip to main content</a>
      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${solid ? 'glass shadow-sm' : ''}`}>
        <nav className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-5" aria-label="Main">
          <Link to="/" aria-label="The City of Talents, home"><Logo light={lightText} /></Link>
          <ul className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <li key={l.to}>
                <NavLink to={l.to} className={({ isActive }) => `relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${lightText ? 'text-white/85 hover:text-white' : 'text-night/75 hover:text-night'} ${isActive ? (lightText ? 'bg-white/15' : 'bg-violet/10 text-violet') : ''}`}>{l.label}</NavLink>
              </li>
            ))}
          </ul>
          <div className="hidden items-center gap-3 md:flex">
            {user ? (
              <button onClick={async () => { await signOut(); nav('/') }} className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold ${lightText ? 'text-white hover:bg-white/10' : 'text-night hover:bg-night/5'}`}>
                <LogOut className="h-4 w-4" aria-hidden /> Sign out
              </button>
            ) : (
              <>
                <Link to="/signin" className={`rounded-full px-4 py-2 text-sm font-semibold ${lightText ? 'text-white hover:bg-white/10' : 'text-night hover:bg-night/5'}`}>Sign in</Link>
                <LinkButton to="/signup" className="!py-2.5">Create account</LinkButton>
              </>
            )}
          </div>
          <button className={`rounded-lg p-2 md:hidden ${lightText ? 'text-white' : 'text-night'}`} onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'}>
            {open ? <X /> : <Menu />}
          </button>
        </nav>
        <AnimatePresence>
          {open && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden md:hidden">
              <ul className="flex flex-col gap-1 px-5 pb-5">
                {links.map((l) => (<li key={l.to}><NavLink to={l.to} className="block rounded-xl px-4 py-3 font-medium text-night hover:bg-violet/10">{l.label}</NavLink></li>))}
                <li className="mt-2">
                  {user ? (
                    <button onClick={async () => { await signOut(); nav('/') }} className="w-full rounded-xl bg-night px-4 py-3 font-semibold text-white">Sign out</button>
                  ) : (
                    <div className="flex gap-2">
                      <Link to="/signin" className="flex-1 rounded-xl border border-night/15 px-4 py-3 text-center font-semibold text-night">Sign in</Link>
                      <Link to="/signup" className="grad-bg flex-1 rounded-xl px-4 py-3 text-center font-semibold text-white">Join</Link>
                    </div>
                  )}
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main id="main" className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div key={loc.pathname} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.28 }}>
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="bg-ink text-white/70">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3">
          <div>
            <Logo light />
            <p className="mt-4 max-w-xs text-sm">Learn skills, build confidence and earn certificates, wherever you are.</p>
          </div>
          <div>
            <h2 className="mb-3 font-display text-sm font-bold text-white">Explore</h2>
            <ul className="space-y-2 text-sm">
              <li><Link className="hover:text-white" to="/courses">Course catalogue</Link></li>
              <li><Link className="hover:text-white" to="/signup">Create an account</Link></li>
              <li><Link className="hover:text-white" to="/signin">Sign in</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="mb-3 font-display text-sm font-bold text-white">Visit us</h2>
            <address className="text-sm not-italic leading-relaxed">The City of Talents<br />Awo Jesu Estate, Off Arapaja Road,<br />Odo Ona Kekere, Ibadan,<br />Oyo State, Nigeria</address>
          </div>
        </div>
        <div className="border-t border-white/10 py-5 text-center text-xs">&copy; {new Date().getFullYear()} The City of Talents. All rights reserved.</div>
      </footer>
    </div>
  )
}
