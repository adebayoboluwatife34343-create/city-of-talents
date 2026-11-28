import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { useAuth } from './auth'
import { supabase } from './supabase'
import { courses, getCourse, type Course } from '../data/courses'

export type QuizAttempt = { courseSlug: string; score: number; total: number; percent: number; passed: boolean; at: string }
export type Submission = { courseSlug: string; text: string; at: string }
export type Profile = { bio: string; phone: string; location: string }

type Data = {
  enrolled: string[]
  completed: Record<string, string[]> // slug -> lesson ids
  attempts: QuizAttempt[]
  submissions: Submission[]
  profile: Profile
  certificates: Record<string, string> // slug -> issued ISO date
}
const empty: Data = { enrolled: [], completed: {}, attempts: [], submissions: [], profile: { bio: '', phone: '', location: '' }, certificates: {} }

type Learning = {
  data: Data
  enroll: (slug: string) => void
  toggleLesson: (slug: string, lessonId: string, done?: boolean) => void
  recordAttempt: (a: QuizAttempt) => void
  submit: (s: Submission) => void
  saveProfile: (p: Profile) => void
  progress: (c: Course) => { done: number; total: number; percent: number }
  bestAttempt: (slug: string) => QuizAttempt | undefined
  certificateReady: (c: Course) => boolean
}
const Ctx = createContext<Learning | null>(null)
const key = (id: string) => `cot.data.${id}`

export function LearningProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth()
  const [data, setData] = useState<Data>(empty)

  // load: local first (instant), then merge from Supabase when configured
  useEffect(() => {
    if (!user) { setData(empty); return }
    const local = localStorage.getItem(key(user.id))
    setData(local ? { ...empty, ...JSON.parse(local) } : empty)
    if (!supabase) return
    ;(async () => {
      const [en, pr, qa, sub, ce, prof] = await Promise.all([
        supabase.from('enrollments').select('course_slug').eq('user_id', user.id),
        supabase.from('progress').select('course_slug,lesson_id').eq('user_id', user.id),
        supabase.from('quiz_attempts').select('*').eq('user_id', user.id),
        supabase.from('assignment_submissions').select('*').eq('user_id', user.id),
        supabase.from('certificates').select('course_slug,issued_at').eq('user_id', user.id),
        supabase.from('profiles').select('bio,phone,location').eq('id', user.id).maybeSingle(),
      ])
      const completed: Record<string, string[]> = {}
      pr.data?.forEach((r) => { (completed[r.course_slug] ||= []).push(r.lesson_id) })
      const certificates: Record<string, string> = {}
      ce.data?.forEach((r) => { certificates[r.course_slug] = r.issued_at })
      setData((d) => ({
        ...d,
        enrolled: en.data ? en.data.map((r) => r.course_slug) : d.enrolled,
        completed: pr.data ? completed : d.completed,
        attempts: qa.data ? qa.data.map((r) => ({ courseSlug: r.course_slug, score: r.score, total: r.total, percent: r.percent, passed: r.passed, at: r.created_at })) : d.attempts,
        submissions: sub.data ? sub.data.map((r) => ({ courseSlug: r.course_slug, text: r.body, at: r.created_at })) : d.submissions,
        certificates: ce.data ? certificates : d.certificates,
        profile: prof.data ? { bio: prof.data.bio ?? '', phone: prof.data.phone ?? '', location: prof.data.location ?? '' } : d.profile,
      }))
    })()
  }, [user])

  const update = useCallback((fn: (d: Data) => Data) => {
    setData((d) => {
      const n = fn(d)
      if (user) localStorage.setItem(key(user.id), JSON.stringify(n))
      return n
    })
  }, [user])

  const enroll = useCallback((slug: string) => {
    update((d) => (d.enrolled.includes(slug) ? d : { ...d, enrolled: [...d.enrolled, slug] }))
    if (supabase && user) void supabase.from('enrollments').upsert({ user_id: user.id, course_slug: slug })
  }, [update, user])

  const bestOf = (d: Data, slug: string) => d.attempts.filter((a) => a.courseSlug === slug).sort((a, b) => b.percent - a.percent)[0]

  const maybeIssue = useCallback((d: Data, slug: string): Data => {
    const c = getCourse(slug)
    if (!c || d.certificates[slug]) return d
    const done = (d.completed[slug] ?? []).length >= c.lessons.length
    const best = bestOf(d, slug)
    const sub = d.submissions.some((s) => s.courseSlug === slug)
    if (done && best?.passed && sub) {
      const at = new Date().toISOString()
      if (supabase && user) void supabase.from('certificates').upsert({ user_id: user.id, course_slug: slug, issued_at: at })
      return { ...d, certificates: { ...d.certificates, [slug]: at } }
    }
    return d
  }, [user])

  const toggleLesson = useCallback((slug: string, lessonId: string, done = true) => {
    update((d) => {
      const cur = d.completed[slug] ?? []
      const next = done ? Array.from(new Set([...cur, lessonId])) : cur.filter((x) => x !== lessonId)
      const enrolled = d.enrolled.includes(slug) ? d.enrolled : [...d.enrolled, slug]
      return maybeIssue({ ...d, enrolled, completed: { ...d.completed, [slug]: next } }, slug)
    })
    if (supabase && user) {
      if (done) void supabase.from('progress').upsert({ user_id: user.id, course_slug: slug, lesson_id: lessonId })
      else void supabase.from('progress').delete().match({ user_id: user.id, course_slug: slug, lesson_id: lessonId })
      void supabase.from('enrollments').upsert({ user_id: user.id, course_slug: slug })
    }
  }, [update, user, maybeIssue])

  const recordAttempt = useCallback((a: QuizAttempt) => {
    update((d) => maybeIssue({ ...d, attempts: [...d.attempts, a] }, a.courseSlug))
    if (supabase && user) void supabase.from('quiz_attempts').insert({ user_id: user.id, course_slug: a.courseSlug, score: a.score, total: a.total, percent: a.percent, passed: a.passed })
  }, [update, user, maybeIssue])

  const submit = useCallback((s: Submission) => {
    update((d) => maybeIssue({ ...d, submissions: [...d.submissions.filter((x) => x.courseSlug !== s.courseSlug), s] }, s.courseSlug))
    if (supabase && user) void supabase.from('assignment_submissions').upsert({ user_id: user.id, course_slug: s.courseSlug, body: s.text }, { onConflict: 'user_id,course_slug' })
  }, [update, user, maybeIssue])

  const saveProfile = useCallback((p: Profile) => {
    update((d) => ({ ...d, profile: p }))
    if (supabase && user) void supabase.from('profiles').upsert({ id: user.id, full_name: user.name, ...p })
  }, [update, user])

  const value = useMemo<Learning>(() => ({
    data, enroll, toggleLesson, recordAttempt, submit, saveProfile,
    progress: (c) => {
      const done = Math.min((data.completed[c.slug] ?? []).length, c.lessons.length)
      return { done, total: c.lessons.length, percent: Math.round((done / c.lessons.length) * 100) }
    },
    bestAttempt: (slug) => bestOf(data, slug),
    certificateReady: (c) => !!data.certificates[c.slug],
  }), [data, enroll, toggleLesson, recordAttempt, submit, saveProfile])

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export const useLearning = () => {
  const c = useContext(Ctx)
  if (!c) throw new Error('useLearning must be used inside LearningProvider')
  return c
}
export { courses }
