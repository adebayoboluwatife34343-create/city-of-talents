import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Award, BookOpenCheck, CheckCircle2, ClipboardList, PlayCircle, ArrowRight } from 'lucide-react'
import { courses } from '../data/courses'
import { useAuth } from '../lib/auth'
import { useLearning } from '../lib/learning'
import { CourseCard } from '../components/CourseCard'
import { LinkButton, ProgressRing, Reveal } from '../components/ui'

export default function Dashboard() {
  const { user } = useAuth()
  const { data, progress } = useLearning()
  const first = (user?.name ?? '').split(' ')[0] || 'there'
  const h = new Date().getHours()
  const greet = h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening'
  const mine = courses.filter((c) => data.enrolled.includes(c.slug))
  const others = courses.filter((c) => !data.enrolled.includes(c.slug))
  const lessonsDone = Object.values(data.completed).reduce((a, l) => a + l.length, 0)
  const certs = Object.keys(data.certificates).length
  const quizzesPassed = new Set(data.attempts.filter((a) => a.passed).map((a) => a.courseSlug)).size
  const inProgress = mine.find((c) => progress(c).percent < 100) ?? mine[0]
  const stats = [
    { icon: PlayCircle, label: 'Lessons completed', v: lessonsDone, c: 'from-violet-500 to-fuchsia-500' },
    { icon: BookOpenCheck, label: 'Quizzes passed', v: quizzesPassed, c: 'from-fuchsia-500 to-amber-500' },
    { icon: ClipboardList, label: 'Assignments submitted', v: data.submissions.length, c: 'from-amber-500 to-teal-500' },
    { icon: Award, label: 'Certificates earned', v: certs, c: 'from-teal-500 to-sky-500' },
  ]
  const activity = [
    ...data.attempts.map((a) => ({ at: a.at, text: `${a.passed ? 'Passed' : 'Attempted'} the ${courses.find((c) => c.slug === a.courseSlug)?.title} quiz (${a.percent}%)` })),
    ...data.submissions.map((s) => ({ at: s.at, text: `Submitted the ${courses.find((c) => c.slug === s.courseSlug)?.title} assignment` })),
    ...Object.entries(data.certificates).map(([s, at]) => ({ at, text: `Earned a certificate in ${courses.find((c) => c.slug === s)?.title}` })),
  ].sort((a, b) => +new Date(b.at) - +new Date(a.at)).slice(0, 5)

  return (
    <div className="pb-24">
      <section className="relative overflow-hidden bg-night pb-28 pt-32 text-white">
        <img src="/img/studio-sm.webp" alt="" className="absolute inset-0 h-full w-full object-cover opacity-20" />
        <div className="absolute -right-10 top-10 h-72 w-72 animate-blob rounded-full bg-fuchsia/40 blur-3xl" aria-hidden />
        <div className="absolute -left-10 bottom-0 h-72 w-72 animate-blob rounded-full bg-violet/50 blur-3xl" aria-hidden />
        <div className="relative mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-5">
          <div>
            <p className="font-semibold text-amber">{greet}</p>
            <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="text-4xl font-extrabold sm:text-5xl">Welcome, <span className="grad-text">{first}</span></motion.h1>
            <p className="mt-3 max-w-lg text-white/75">{mine.length ? 'Pick up where you left off and keep your momentum going.' : 'Choose your first course and start learning today.'}</p>
          </div>
          {inProgress ? (
            <LinkButton to={`/learn/${inProgress.slug}/${(inProgress.lessons.find((l) => !(data.completed[inProgress.slug] ?? []).includes(l.id)) ?? inProgress.lessons[0]).id}`} variant="light">Continue: {inProgress.title}<ArrowRight className="h-4 w-4" aria-hidden /></LinkButton>
          ) : (
            <LinkButton to="/courses" variant="light">Browse courses <ArrowRight className="h-4 w-4" aria-hidden /></LinkButton>
          )}
        </div>
      </section>

      <div className="relative z-10 mx-auto -mt-14 max-w-6xl px-5">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.07}>
              <div className="glass card-shadow flex items-center gap-4 rounded-3xl p-5">
                <span className={`grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br ${s.c} text-white`}><s.icon className="h-6 w-6" aria-hidden /></span>
                <div><p className="font-display text-3xl font-extrabold text-night">{s.v}</p><p className="text-sm text-night/70">{s.label}</p></div>
              </div>
            </Reveal>
          ))}
        </div>

        <h2 className="mt-14 text-2xl font-bold text-night">My courses</h2>
        {mine.length ? (
          <div className="mt-6 grid gap-5 lg:grid-cols-2">
            {mine.map((c) => {
              const p = progress(c)
              const next = c.lessons.find((l) => !(data.completed[c.slug] ?? []).includes(l.id))
              return (
                <Reveal key={c.slug}>
                  <div className="card-shadow flex items-center gap-5 rounded-3xl bg-white p-5">
                    <img src={c.image.replace('.webp', '-sm.webp')} alt="" className="hidden h-28 w-28 shrink-0 rounded-2xl object-cover sm:block" />
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-night">{c.title}</h3>
                      <p className="mt-1 text-sm text-night/70">{p.done} of {p.total} lessons{data.certificates[c.slug] ? ' · Certificate earned' : ''}</p>
                      <Link to={data.certificates[c.slug] ? `/certificates/${c.slug}` : `/learn/${c.slug}/${next ? next.id : 'quiz'}`} className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-violet hover:underline">{data.certificates[c.slug] ? 'View certificate' : p.percent ? 'Continue' : 'Start'} <ArrowRight className="h-4 w-4" aria-hidden /></Link>
                    </div>
                    <ProgressRing percent={p.percent} />
                  </div>
                </Reveal>
              )
            })}
          </div>
        ) : (
          <div className="card-shadow mt-6 rounded-3xl bg-white p-10 text-center"><p className="text-night/70">You have not started a course yet.</p><div className="mt-4"><LinkButton to="/courses">Find a course</LinkButton></div></div>
        )}

        {activity.length > 0 && (
          <>
            <h2 className="mt-14 text-2xl font-bold text-night">Recent activity</h2>
            <ul className="card-shadow mt-6 divide-y divide-night/10 rounded-3xl bg-white">
              {activity.map((a, i) => (<li key={i} className="flex items-center gap-3 p-4"><CheckCircle2 className="h-5 w-5 text-teal" aria-hidden /><span className="flex-1 text-night/85">{a.text}</span><time className="text-xs text-night/50">{new Date(a.at).toLocaleDateString()}</time></li>))}
            </ul>
          </>
        )}

        {others.length > 0 && (
          <>
            <h2 className="mt-14 text-2xl font-bold text-night">{mine.length ? 'More courses for you' : 'Courses to start with'}</h2>
            <div className="mt-6 grid gap-7 md:grid-cols-2 lg:grid-cols-3">{others.map((c) => (<CourseCard key={c.slug} course={c} />))}</div>
          </>
        )}
      </div>
    </div>
  )
}
