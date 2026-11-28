import { Navigate, useLocation } from 'react-router-dom'
import type { ReactNode } from 'react'
import { useAuth } from '../lib/auth'

export function Guard({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth()
  const loc = useLocation()
  if (loading) return <div className="grid min-h-[60vh] place-items-center pt-24"><div className="h-10 w-10 animate-spin rounded-full border-4 border-violet/20 border-t-violet" role="status" aria-label="Loading" /></div>
  if (!user) return <Navigate to="/signin" state={{ from: loc.pathname }} replace />
  return <>{children}</>
}
