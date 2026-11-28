import { Link, Navigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Award, Download, Lock, Star } from 'lucide-react'
import { courses, getCourse } from '../data/courses'
import { useAuth } from '../lib/auth'
import { useLearning } from '../lib/learning'
import { Button, LinkButton, PageHeader, Reveal } from '../components/ui'

const certId = (userId: string, slug: string) => {
  let h = 2166136261
  for (const ch of `${userId}:${slug}`) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619) }
  return `COT-${(h >>> 0).toString(36).toUpperCase().padStart(7, '0')}`
}

export function CertificateList() {
  const { data, progress } = useLearning()
  return (
    <>
      <PageHeader eyebrow="Certificates" title={<>Your <span className="grad-text">achievements</span></>}>Finish all lessons, pass the quiz and submit the assignment to unlock a course certificate.</PageHeader>
      <div className="mx-auto grid max-w-6xl gap-6 px-5 py-14 md:grid-cols-2 lg:grid-cols-3">
        {courses.map((c, i) => {
          const earned = data.certificates[c.slug]
          return (
            <Reveal key={c.slug} delay={i * 0.08}>
              <motion.div whileHover={{ y: -6 }} className={`card-shadow relative h-full overflow-hidden rounded-3xl p-6 ${earned ? 'bg-gradient-to-br from-violet to-fuchsia text-white' : 'bg-white'}`}>
                {earned ? <Award className="h-10 w-10" aria-hidden /> : <Lock className="h-10 w-10 text-night/30" aria-hidden />}
                <h2 className={`mt-4 text-xl font-bold ${earned ? '' : 'text-night'}`}>{c.title}</h2>
                {earned ? (
                  <>
                    <p className="mt-1 text-sm text-white/85">Earned {new Date(earned).toLocaleDateString(undefined, { dateStyle: 'long' })}</p>
                    <div className="mt-5"><LinkButton to={`/certificates/${c.slug}`} variant="light">View and print</LinkButton></div>
                  </>
                ) : (
                  <>
                    <p className="mt-1 text-sm text-night/70">{progress(c).done} of {progress(c).total} lessons done</p>
                    <div className="mt-5"><LinkButton to={`/courses/${c.slug}`} variant="outline">Open course</LinkButton></div>
                  </>
                )}
              </motion.div>
            </Reveal>
          )
        })}
      </div>
    </>
  )
}

export function CertificateView() {
  const { slug } = useParams()
  const { user } = useAuth()
  const { data } = useLearning()
  const course = getCourse(slug)
  if (!course || !user) return <Navigate to="/certificates" replace />
  const at = data.certificates[course.slug]
  if (!at) return <Navigate to={`/courses/${course.slug}`} replace />

  return (
    <div className="px-4 pb-20 pt-28">
      <div className="no-print mx-auto mb-6 flex max-w-4xl flex-wrap items-center justify-between gap-3">
        <Link to="/certificates" className="text-sm font-semibold text-violet hover:underline">&larr; All certificates</Link>
        <Button onClick={() => window.print()}><Download className="h-4 w-4" aria-hidden />Print or save as PDF</Button>
      </div>
      <motion.div initial={{ opacity: 0, scale: 0.96, rotateX: 8 }} animate={{ opacity: 1, scale: 1, rotateX: 0 }} transition={{ duration: 0.8 }} className="mx-auto max-w-4xl rounded-[28px] bg-gradient-to-br from-violet via-fuchsia to-amber p-2 shadow-2xl">
        <div className="relative overflow-hidden rounded-[22px] bg-white px-6 py-12 text-center sm:px-16 sm:py-16">
          <div className="absolute -left-16 -top-16 h-56 w-56 rounded-full bg-violet/10" aria-hidden />
          <div className="absolute -bottom-20 -right-16 h-64 w-64 rounded-full bg-fuchsia/10" aria-hidden />
          <div className="relative">
            <div className="grad-bg mx-auto grid h-16 w-16 place-items-center rounded-2xl"><Star className="h-8 w-8 fill-white text-white" aria-hidden /></div>
            <p className="mt-4 font-display text-sm font-bold uppercase tracking-[0.3em] text-night/60">The City of Talents</p>
            <h1 className="mt-6 text-3xl font-extrabold text-night sm:text-5xl">Certificate of Completion</h1>
            <p className="mt-6 text-night/60">This certifies that</p>
            <p className="grad-text mt-2 font-display text-4xl font-extrabold sm:text-5xl">{user.name}</p>
            <p className="mt-6 text-night/60">has successfully completed the course</p>
            <p className="mt-2 font-display text-2xl font-bold text-night sm:text-3xl">{course.title}</p>
            <div className="mt-10 flex flex-wrap items-end justify-center gap-10 text-sm text-night/70">
              <div><p className="font-semibold text-night">{new Date(at).toLocaleDateString(undefined, { dateStyle: 'long' })}</p><p className="border-t border-night/20 pt-1">Date issued</p></div>
              <div><p className="font-semibold text-night">{certId(user.id, course.slug)}</p><p className="border-t border-night/20 pt-1">Certificate ID</p></div>
            </div>
            <p className="mt-8 text-xs text-night/50">Awo Jesu Estate, Off Arapaja Road, Odo Ona Kekere, Ibadan, Oyo State, Nigeria</p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
