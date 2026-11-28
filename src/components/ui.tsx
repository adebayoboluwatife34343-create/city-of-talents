import { motion, useInView } from 'framer-motion'
import { Link, type LinkProps } from 'react-router-dom'
import { useRef, type ButtonHTMLAttributes, type ReactNode } from 'react'
import { Star } from 'lucide-react'

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <span className="grad-bg grid h-9 w-9 place-items-center rounded-xl shadow-lg shadow-fuchsia-500/30">
        <Star className="h-5 w-5 fill-white text-white" aria-hidden />
      </span>
      <span className={`font-display text-[15px] font-bold leading-none tracking-tight ${light ? 'text-white' : 'text-night'}`}>
        THE CITY<br />
        <span className="grad-text text-[15px]">OF TALENTS</span>
      </span>
    </span>
  )
}

export function Reveal({ children, delay = 0, y = 28, className = '' }: { children: ReactNode; delay?: number; y?: number; className?: string }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -80px 0px' })
  return (
    <motion.div ref={ref} className={className} initial={{ opacity: 0, y }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  )
}

const base = 'group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3 text-sm font-semibold transition-shadow focus-visible:outline-offset-4'
const variants = {
  primary: 'grad-bg text-white shadow-lg shadow-fuchsia-500/30 hover:shadow-xl hover:shadow-fuchsia-500/40',
  light: 'bg-white text-night shadow-lg hover:shadow-xl',
  ghost: 'glass text-night hover:bg-white/90',
  dark: 'bg-night text-white hover:bg-ink',
  outline: 'border border-night/15 bg-white/70 text-night hover:bg-white',
}
type V = keyof typeof variants

export function LinkButton({ variant = 'primary', className = '', children, ...p }: LinkProps & { variant?: V }) {
  return (
    <motion.span whileHover={{ y: -2, scale: 1.03 }} whileTap={{ scale: 0.97 }} className="inline-block">
      <Link {...p} className={`${base} ${variants[variant]} ${className}`}>
        <span className="pointer-events-none absolute inset-0 -translate-x-full skew-x-12 bg-white/25 transition-transform duration-700 group-hover:translate-x-full" aria-hidden />
        <span className="relative flex items-center gap-2">{children}</span>
      </Link>
    </motion.span>
  )
}

export function Button({ variant = 'primary', className = '', children, ...p }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: V }) {
  return (
    <motion.span whileHover={p.disabled ? undefined : { y: -2, scale: 1.03 }} whileTap={p.disabled ? undefined : { scale: 0.97 }} className="inline-block">
      <button {...p} className={`${base} ${variants[variant]} disabled:cursor-not-allowed disabled:opacity-50 ${className}`}>
        <span className="pointer-events-none absolute inset-0 -translate-x-full skew-x-12 bg-white/25 transition-transform duration-700 group-hover:translate-x-full" aria-hidden />
        <span className="relative flex items-center gap-2">{children}</span>
      </button>
    </motion.span>
  )
}

export function ProgressBar({ percent, className = '' }: { percent: number; className?: string }) {
  return (
    <div className={`h-2.5 w-full overflow-hidden rounded-full bg-night/10 ${className}`} role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}>
      <motion.div className="grad-bg h-full rounded-full" initial={{ width: 0 }} animate={{ width: `${percent}%` }} transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }} />
    </div>
  )
}

export function ProgressRing({ percent, size = 72 }: { percent: number; size?: number }) {
  const r = size / 2 - 7
  const c = 2 * Math.PI * r
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label={`${percent}% complete`}>
      <defs><linearGradient id="ring" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7c3aed" /><stop offset="1" stopColor="#ec4899" /></linearGradient></defs>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(30,27,75,.1)" strokeWidth="7" />
      <motion.circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="url(#ring)" strokeWidth="7" strokeLinecap="round" strokeDasharray={c} initial={{ strokeDashoffset: c }} animate={{ strokeDashoffset: c * (1 - percent / 100) }} transition={{ duration: 1.2, ease: 'easeOut' }} transform={`rotate(-90 ${size / 2} ${size / 2})`} />
      <text x="50%" y="50%" dominantBaseline="central" textAnchor="middle" className="fill-night font-display text-[15px] font-bold">{percent}%</text>
    </svg>
  )
}

export function PageHeader({ eyebrow, title, children }: { eyebrow?: string; title: ReactNode; children?: ReactNode }) {
  return (
    <div className="relative overflow-hidden bg-night pb-20 pt-32 text-white">
      <div className="absolute -left-20 top-10 h-72 w-72 animate-blob rounded-full bg-violet/50 blur-3xl" aria-hidden />
      <div className="absolute -right-10 bottom-0 h-72 w-72 animate-blob rounded-full bg-fuchsia/40 blur-3xl" style={{ animationDelay: '-6s' }} aria-hidden />
      <div className="relative mx-auto max-w-6xl px-5">
        {eyebrow && <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-amber">{eyebrow}</p>}
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl text-4xl font-extrabold sm:text-5xl">{title}</motion.h1>
        {children && <div className="mt-4 max-w-2xl text-lg text-white/75">{children}</div>}
      </div>
    </div>
  )
}
