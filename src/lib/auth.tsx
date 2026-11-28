import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { supabase } from './supabase'

export type User = { id: string; email: string; name: string }

type AuthState = {
  user: User | null
  loading: boolean
  signUp: (name: string, email: string, password: string) => Promise<string | null>
  signIn: (email: string, password: string) => Promise<string | null>
  signOut: () => Promise<void>
}

const Ctx = createContext<AuthState | null>(null)
const USERS = 'cot.demo.users'
const SESSION = 'cot.demo.session'

type DemoUser = User & { password: string }
const readUsers = (): DemoUser[] => JSON.parse(localStorage.getItem(USERS) || '[]')

const hash = async (s: string) => {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s))
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('')
}

const fromSb = (u: { id: string; email?: string; user_metadata?: Record<string, unknown> }): User => ({
  id: u.id,
  email: u.email ?? '',
  name: (u.user_metadata?.full_name as string) || (u.email ?? '').split('@')[0],
})

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (supabase) {
      supabase.auth.getSession().then(({ data }) => {
        setUser(data.session ? fromSb(data.session.user) : null)
        setLoading(false)
      })
      const { data } = supabase.auth.onAuthStateChange((_e, s) => setUser(s ? fromSb(s.user) : null))
      return () => data.subscription.unsubscribe()
    }
    const id = localStorage.getItem(SESSION)
    const u = readUsers().find((x) => x.id === id)
    setUser(u ? { id: u.id, email: u.email, name: u.name } : null)
    setLoading(false)
  }, [])

  const signUp = useCallback(async (name: string, email: string, password: string) => {
    if (supabase) {
      const { data, error } = await supabase.auth.signUp({ email, password, options: { data: { full_name: name } } })
      if (error) return error.message
      if (!data.session) return 'CHECK_EMAIL'
      return null
    }
    const users = readUsers()
    if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) return 'An account with this email already exists. Try signing in.'
    const u = { id: crypto.randomUUID(), email, name, password: await hash(password) }
    localStorage.setItem(USERS, JSON.stringify([...users, u]))
    localStorage.setItem(SESSION, u.id)
    setUser({ id: u.id, email, name })
    return null
  }, [])

  const signIn = useCallback(async (email: string, password: string) => {
    if (supabase) {
      const { error } = await supabase.auth.signInWithPassword({ email, password })
      return error ? error.message : null
    }
    const h = await hash(password)
    const u = readUsers().find((x) => x.email.toLowerCase() === email.toLowerCase() && x.password === h)
    if (!u) return 'Email or password is not correct.'
    localStorage.setItem(SESSION, u.id)
    setUser({ id: u.id, email: u.email, name: u.name })
    return null
  }, [])

  const signOut = useCallback(async () => {
    if (supabase) await supabase.auth.signOut()
    else localStorage.removeItem(SESSION)
    setUser(null)
  }, [])

  const value = useMemo(() => ({ user, loading, signUp, signIn, signOut }), [user, loading, signUp, signIn, signOut])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export const useAuth = () => {
  const c = useContext(Ctx)
  if (!c) throw new Error('useAuth must be used inside AuthProvider')
  return c
}
