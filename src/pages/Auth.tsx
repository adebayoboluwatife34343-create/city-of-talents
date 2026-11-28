import { useState, type FormEvent } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { AlertCircle, Eye, EyeOff, MailCheck } from 'lucide-react'
import { Button, Logo } from '../components/ui'
import { useAuth } from '../lib/auth'

export default function Auth({ mode }: { mode: 'signin' | 'signup' }) {
  const { user, signIn, signUp } = useAuth()
  const nav = useNavigate()
  const loc = useLocation()
  const from = (loc.state as { from?: string } | null)?.from || '/dashboard'
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [pw, setPw] = useState('')
  const [show, setShow] = useState(false)
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  const [checkEmail, setCheckEmail] = useState(false)
  const up = mode === 'signup'

  if (user) return <Navigate to={from} replace />

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setErr('')
    if (up && pw.length < 8) return setErr('Please choose a password with at least 8 characters.')
    setBusy(true)
    const r = up ? await signUp(name.trim(), email.trim(), pw) : await signIn(email.trim(), pw)
    setBusy(false)
    if (r === 'CHECK_EMAIL') return setCheckEmail(true)
    if (r) return setErr(r)
    nav(from, { replace: true })
  }

  const input = 'w-full rounded-2xl border border-night/15 bg-white px-4 py-3 outline-none transition focus:border-violet focus:ring-4 focus:ring-violet/15'

  return (
    <div className="relative grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-night lg:block">
        <img src="/img/lab-class.webp" alt="" className="absolute inset-0 h-full w-full object-cover opacity-70" />
        <div className="absolute inset-0 bg-gradient-to-br from-night/80 via-violet/50 to-fuchsia/40" />
        <div className="relative flex h-full flex-col justify-end p-14 text-white">
          <h2 className="max-w-md text-4xl font-extrabold">Every great talent starts with a first lesson.</h2>
          <p className="mt-4 max-w-md text-white/80">Learn at your own pace and collect certificates as you finish each course.</p>
        </div>
      </div>
      <div className="relative flex items-center justify-center overflow-hidden px-5 py-28">
        <div className="absolute -right-20 -top-20 h-72 w-72 animate-blob rounded-full bg-fuchsia/20 blur-3xl" aria-hidden />
        <div className="absolute -bottom-20 -left-20 h-72 w-72 animate-blob rounded-full bg-violet/20 blur-3xl" aria-hidden />
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="glass card-shadow relative w-full max-w-md rounded-3xl p-8">
          <Link to="/" aria-label="Home"><Logo /></Link>
          {checkEmail ? (
            <div className="mt-8 text-center">
              <MailCheck className="mx-auto h-12 w-12 text-violet" aria-hidden />
              <h1 className="mt-4 text-2xl font-bold text-night">Check your email</h1>
              <p className="mt-2 text-night/70">We sent a confirmation link to {email}. Click it, then come back to sign in.</p>
              <Link to="/signin" className="mt-6 inline-block font-semibold text-violet">Go to sign in</Link>
            </div>
          ) : (
            <>
              <h1 className="mt-8 text-3xl font-extrabold text-night">{up ? 'Create your account' : 'Welcome back'}</h1>
              <p className="mt-1 text-night/70">{up ? 'Join The City of Talents and start learning.' : 'Sign in to continue your courses.'}</p>
              <form onSubmit={submit} className="mt-6 space-y-4">
                {up && (
                  <div>
                    <label htmlFor="name" className="mb-1 block text-sm font-semibold text-night">Full name</label>
                    <input id="name" required autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className={input} />
                  </div>
                )}
                <div>
                  <label htmlFor="email" className="mb-1 block text-sm font-semibold text-night">Email</label>
                  <input id="email" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className={input} />
                </div>
                <div>
                  <label htmlFor="pw" className="mb-1 block text-sm font-semibold text-night">Password</label>
                  <div className="relative">
                    <input id="pw" type={show ? 'text' : 'password'} required autoComplete={up ? 'new-password' : 'current-password'} value={pw} onChange={(e) => setPw(e.target.value)} className={`${input} pr-12`} />
                    <button type="button" onClick={() => setShow(!show)} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-night/60 hover:text-night" aria-label={show ? 'Hide password' : 'Show password'}>
                      {show ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                    </button>
                  </div>
                </div>
                {err && <p role="alert" className="flex items-start gap-2 rounded-xl bg-red-50 p-3 text-sm text-red-700"><AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />{err}</p>}
                <Button type="submit" disabled={busy} className="w-full">{busy ? 'Please wait...' : up ? 'Create account' : 'Sign in'}</Button>
              </form>
              <p className="mt-6 text-center text-sm text-night/70">
                {up ? 'Already have an account?' : 'New here?'}{' '}
                <Link to={up ? '/signin' : '/signup'} className="font-semibold text-violet">{up ? 'Sign in' : 'Create an account'}</Link>
              </p>
            </>
          )}
        </motion.div>
      </div>
    </div>
  )
}
