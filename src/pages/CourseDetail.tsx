import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { CheckCircle2, Circle, ClipboardList, Clock, FileQuestion, PlayCircle, Award, BookOpen } from 'lucide-react'
import { getCourse, totalMinutes } from '../data/courses'
import { Button, LinkButton, ProgressBar, Reveal } from '../components/ui'
import { useAuth } from '../lib/auth'
import { useLearning } from '../lib/learning'

export default function CourseDetail() {
  const { slug } = useParams()
  const course = getCourse(slug)
  const { user } = useAuth()
  const { data, enroll, progress } = useLearning()
  const nav = useNavigate()
  if (!course) return <Navigate to="/courses" replace />
  const enrolled = data.enrolled.includes(course.slug)
  const p = progress(course)
  const done = data.completed[course.slug] ?? []
  const next = course.lessons.find((l) => !done.includes(l.id)) ?? course.lessons[0]

  const start = () => {
    if (!user) return nav('/signup', { state: { from: `/courses/${course.slug}` } })
    enroll(course.slug)
    nav(`/learn/${course.slug}/${next.id}`)
  }

  return (
    <>
      <section className="relative isolate overflow-hidden bg-night pb-24 pt-32 text-white">
        <img src={course.image} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover opacity-40" />
        <div className={`absolute inset-0 -z-10 bg-gradient-to-br from-night via-night/85 to-transparent`} />
        <div className="mx-auto grid max-w-6xl gap-8 px-5 lg:grid-cols-[1fr_340px]">
          <div>
            <Link to="/courses" className="text-sm font-semibold text-amber hover:underline">&larr; All courses</Link>
            <div className="mt-4 flex flex-wrap items-center gap-2 text-xs font-semibold">
              <span className="glass-dark rounded-full px-3 py-1">{course.category}</span>
              <span className="glass-dark rounded-full px-3 py-1">{course.level}</span>
              {course.sample && <span className="rounded-full bg-white/90 px-3 py-1 text-night">Sample course</span>}
            </div>
            <h1 className="mt-4 text-4xl font-extrabold sm:text-5xl">{course.title}</h1>
            <p className="mt-4 max-w-2xl text-lg text-white/80">{course.description}</p>
            <div className="mt-6 flex flex-wrap gap-5 text-sm text-white/80">
              <span className="flex items-center gap-2"><PlayCircle className="h-5 w-5" aria-hidden />{course.lessons.length} lessons</span>
              <span className="flex items-center gap-2"><Clock className="h-5 w-5" aria-hidden />{totalMinutes(course)} minutes</span>
              <span className="flex items-center gap-2"><FileQuestion className="h-5 w-5" aria-hidden />Quiz and assignment</span>
              <span className="flex items-center gap-2"><Award className="h-5 w-5" aria-hidden />Certificate</span>
            </div>
          </div>
          <div className="glass card-shadow self-end rounded-3xl p-6 text-night">
            {enrolled && (<div className="mb-4"><div className="mb-1.5 flex justify-between text-sm font-semibold"><span>Your progress</span><span>{p.percent}%</span></div><ProgressBar percent={p.percent} /></div>)}
            <Button onClick={start} className="w-full">{enrolled ? (p.done ? 'Continue learning' : 'Start course') : user ? 'Enrol and start' : 'Create account to start'}</Button>
            {!user && <p className="mt-3 text-center text-sm text-night/70">Already a student? <Link className="font-semibold text-violet" to="/signin" state={{ from: `/courses/${course.slug}` }}>Sign in</Link></p>}
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 lg:grid-cols-[1fr_340px]">
        <div>
          <Reveal>
            <h2 className="text-2xl font-bold text-night">What you will learn</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {course.outcomes.map((o) => (<li key={o} className="flex items-start gap-3 rounded-2xl bg-white p-4 card-shadow"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal" aria-hidden /><span className="text-night/80">{o}</span></li>))}
            </ul>
          </Reveal>
          <Reveal>
            <h2 className="mt-14 text-2xl font-bold text-night">Course content</h2>
            <ol className="mt-5 space-y-3">
              {course.lessons.map((l, i) => {
                const isDone = done.includes(l.id)
                return (
                  <li key={l.id}>
                    <Link to={user ? `/learn/${course.slug}/${l.id}` : '/signup'} state={{ from: `/learn/${course.slug}/${l.id}` }} className="card-shadow group flex items-center gap-4 rounded-2xl bg-white p-4 transition hover:-translate-y-0.5 hover:shadow-lg">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-violet/10 font-display font-bold text-violet">{i + 1}</span>
                      <span className="flex-1"><span className="block font-semibold text-night">{l.title}</span><span className="text-sm text-night/60">{l.video ? 'Video lesson' : 'Reading lesson'} &middot; {l.minutes} min</span></span>
                      {isDone ? <CheckCircle2 className="h-6 w-6 text-teal" aria-label="Completed" /> : <Circle className="h-6 w-6 text-night/20" aria-hidden />}
                    </Link>
                  </li>
                )
              })}
              <li className="card-shadow flex items-center gap-4 rounded-2xl bg-white p-4"><span className="grid h-10 w-10 place-items-center rounded-xl bg-fuchsia/10 text-fuchsia"><FileQuestion className="h-5 w-5" aria-hidden /></span><span><span className="block font-semibold text-night">Final quiz</span><span className="text-sm text-night/60">{course.quiz.questions.length} questions &middot; pass mark {course.quiz.passMark}%</span></span></li>
              <li className="card-shadow flex items-center gap-4 rounded-2xl bg-white p-4"><span className="grid h-10 w-10 place-items-center rounded-xl bg-amber/15 text-amber"><ClipboardList className="h-5 w-5" aria-hidden /></span><span><span className="block font-semibold text-night">Assignment</span><span className="text-sm text-night/60">{course.assignment.title}</span></span></li>
            </ol>
          </Reveal>
        </div>
        <aside className="h-fit rounded-3xl bg-gradient-to-br from-violet to-fuchsia p-6 text-white lg:sticky lg:top-28">
          <BookOpen className="h-8 w-8" aria-hidden />
          <h2 className="mt-3 text-xl font-bold">How you earn your certificate</h2>
          <ul className="mt-4 space-y-3 text-sm text-white/90">
            <li className="flex gap-2"><CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden />Complete every lesson</li>
            <li className="flex gap-2"><CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden />Pass the quiz with {course.quiz.passMark}% or more</li>
            <li className="flex gap-2"><CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden />Submit your assignment</li>
          </ul>
          {!user && <LinkButton to="/signup" variant="light" className="mt-6 w-full">Get started</LinkButton>}
        </aside>
      </div>
    </>
  )
}
