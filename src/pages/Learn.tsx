import { useEffect, useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Award, CheckCircle2, ChevronLeft, ChevronRight, ClipboardList, FileQuestion, PartyPopper, RotateCcw, XCircle, Circle, PlayCircle, BookOpen } from 'lucide-react'
import { getCourse, type Course } from '../data/courses'
import { useLearning } from '../lib/learning'
import { Button, LinkButton, ProgressBar } from '../components/ui'
import { VideoPlayer } from '../components/VideoPlayer'

export default function Learn() {
  const { slug, item } = useParams()
  const course = getCourse(slug)
  const { data, progress, toggleLesson, enroll } = useLearning()
  const nav = useNavigate()
  useEffect(() => { if (course) enroll(course.slug) }, [course, enroll])
  if (!course) return <Navigate to="/courses" replace />
  const lesson = course.lessons.find((l) => l.id === item)
  if (!lesson && item !== 'quiz' && item !== 'assignment') return <Navigate to={`/learn/${course.slug}/${course.lessons[0].id}`} replace />

  const done = data.completed[course.slug] ?? []
  const p = progress(course)
  const idx = lesson ? course.lessons.findIndex((l) => l.id === lesson.id) : -1
  const nextPath = lesson ? (idx < course.lessons.length - 1 ? course.lessons[idx + 1].id : 'quiz') : item === 'quiz' ? 'assignment' : null
  const prevPath = lesson ? (idx > 0 ? course.lessons[idx - 1].id : null) : item === 'quiz' ? course.lessons[course.lessons.length - 1].id : 'quiz'
  const best = data.attempts.filter((a) => a.courseSlug === course.slug).sort((a, b) => b.percent - a.percent)[0]
  const submitted = data.submissions.some((s) => s.courseSlug === course.slug)
  const hasCert = !!data.certificates[course.slug]

  return (
    <div className="pt-[72px]">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 lg:grid-cols-[320px_1fr]">
        <aside className="lg:sticky lg:top-24 lg:h-fit" aria-label="Course navigation">
          <div className="card-shadow rounded-3xl bg-white p-5">
            <Link to={`/courses/${course.slug}`} className="text-xs font-semibold text-violet hover:underline">&larr; Course overview</Link>
            <h2 className="mt-2 text-lg font-bold leading-snug text-night">{course.title}</h2>
            <div className="mt-3 mb-1.5 flex justify-between text-xs font-semibold text-night/70"><span>{p.done} of {p.total} lessons</span><span>{p.percent}%</span></div>
            <ProgressBar percent={p.percent} />
            <nav className="mt-5 space-y-1">
              {course.lessons.map((l) => {
                const active = l.id === item, d = done.includes(l.id)
                return (
                  <Link key={l.id} to={`/learn/${course.slug}/${l.id}`} aria-current={active ? 'page' : undefined} className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition ${active ? 'bg-violet/10 font-semibold text-violet' : 'text-night/80 hover:bg-night/5'}`}>
                    {d ? <CheckCircle2 className="h-5 w-5 shrink-0 text-teal" aria-label="Completed" /> : l.video ? <PlayCircle className="h-5 w-5 shrink-0 text-night/30" aria-hidden /> : <Circle className="h-5 w-5 shrink-0 text-night/30" aria-hidden />}
                    <span className="flex-1">{l.title}</span>
                  </Link>
                )
              })}
              <Link to={`/learn/${course.slug}/quiz`} aria-current={item === 'quiz' ? 'page' : undefined} className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm ${item === 'quiz' ? 'bg-fuchsia/10 font-semibold text-fuchsia' : 'text-night/80 hover:bg-night/5'}`}>
                {best?.passed ? <CheckCircle2 className="h-5 w-5 text-teal" aria-label="Passed" /> : <FileQuestion className="h-5 w-5 text-night/30" aria-hidden />}Final quiz
              </Link>
              <Link to={`/learn/${course.slug}/assignment`} aria-current={item === 'assignment' ? 'page' : undefined} className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm ${item === 'assignment' ? 'bg-amber/15 font-semibold text-amber' : 'text-night/80 hover:bg-night/5'}`}>
                {submitted ? <CheckCircle2 className="h-5 w-5 text-teal" aria-label="Submitted" /> : <ClipboardList className="h-5 w-5 text-night/30" aria-hidden />}Assignment
              </Link>
            </nav>
            {hasCert && <LinkButton to={`/certificates/${course.slug}`} className="mt-5 w-full"><Award className="h-4 w-4" aria-hidden />View certificate</LinkButton>}
          </div>
        </aside>

        <section aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.div key={item} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.25 }}>
              {lesson && (
                <div>
                  <h1 className="mb-5 text-3xl font-extrabold text-night">{lesson.title}</h1>
                  {lesson.video ? (
                    <VideoPlayer src={lesson.video} poster={lesson.poster} onEnded={() => toggleLesson(course.slug, lesson.id, true)} />
                  ) : (
                    <div className="grad-bg flex items-center gap-4 rounded-3xl p-6 text-white"><BookOpen className="h-10 w-10 shrink-0" aria-hidden /><p className="font-semibold">Reading lesson &middot; about {lesson.minutes} minutes</p></div>
                  )}
                  <div className="card-shadow mt-6 rounded-3xl bg-white p-7">
                    <h2 className="text-lg font-bold text-night">Lesson notes</h2>
                    <div className="mt-3 space-y-4 leading-relaxed text-night/80">{lesson.notes.map((n, i) => (<p key={i}>{n}</p>))}</div>
                  </div>
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                    <PrevNext course={course} prev={prevPath} />
                    <div className="flex gap-3">
                      <Button variant={done.includes(lesson.id) ? 'outline' : 'primary'} onClick={() => toggleLesson(course.slug, lesson.id, !done.includes(lesson.id))}>
                        <CheckCircle2 className="h-4 w-4" aria-hidden />{done.includes(lesson.id) ? 'Completed. Undo' : 'Mark as complete'}
                      </Button>
                      {nextPath && <Button variant="dark" onClick={() => { toggleLesson(course.slug, lesson.id, true); nav(`/learn/${course.slug}/${nextPath}`) }}>Next <ChevronRight className="h-4 w-4" aria-hidden /></Button>}
                    </div>
                  </div>
                </div>
              )}
              {item === 'quiz' && <Quiz course={course} />}
              {item === 'assignment' && <Assignment course={course} />}
              {!lesson && <div className="mt-6"><PrevNext course={course} prev={prevPath} />{nextPath && item === 'quiz' && best?.passed && <span className="ml-3"><LinkButton to={`/learn/${course.slug}/${nextPath}`} variant="dark">Next: assignment <ChevronRight className="h-4 w-4" aria-hidden /></LinkButton></span>}</div>}
            </motion.div>
          </AnimatePresence>
        </section>
      </div>
    </div>
  )
}

function PrevNext({ course, prev }: { course: Course; prev: string | null }) {
  if (!prev) return <span />
  return <LinkButton to={`/learn/${course.slug}/${prev}`} variant="outline"><ChevronLeft className="h-4 w-4" aria-hidden />Back</LinkButton>
}

function Quiz({ course }: { course: Course }) {
  const { recordAttempt, data } = useLearning()
  const qs = course.quiz.questions
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [result, setResult] = useState<{ score: number; percent: number; passed: boolean } | null>(null)
  const prior = data.attempts.filter((a) => a.courseSlug === course.slug)

  const submit = () => {
    const score = qs.filter((q) => answers[q.id] === q.answer).length
    const percent = Math.round((score / qs.length) * 100)
    const passed = percent >= course.quiz.passMark
    setResult({ score, percent, passed })
    recordAttempt({ courseSlug: course.slug, score, total: qs.length, percent, passed, at: new Date().toISOString() })
  }

  return (
    <div>
      <h1 className="text-3xl font-extrabold text-night">Final quiz</h1>
      <p className="mt-2 text-night/70">{qs.length} questions. You need {course.quiz.passMark}% to pass, and you can retake it as often as you like.{prior.length > 0 && ` Attempts so far: ${prior.length}.`}</p>
      <div className="mt-6 space-y-5">
        {qs.map((q, qi) => (
          <fieldset key={q.id} className="card-shadow rounded-3xl bg-white p-6" disabled={!!result}>
            <legend className="px-1 text-lg font-bold text-night"><span className="mr-2 text-fuchsia">{qi + 1}.</span>{q.prompt}</legend>
            <div className="mt-4 grid gap-2.5">
              {q.options.map((o, oi) => {
                const sel = answers[q.id] === oi
                const state = result ? (oi === q.answer ? 'border-teal bg-teal/10' : sel ? 'border-red-400 bg-red-50' : 'border-night/10') : sel ? 'border-violet bg-violet/10' : 'border-night/10 hover:border-violet/50'
                return (
                  <label key={oi} className={`flex cursor-pointer items-center gap-3 rounded-2xl border-2 px-4 py-3 transition has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-violet ${state}`}>
                    <input type="radio" name={q.id} className="sr-only" checked={sel} onChange={() => setAnswers({ ...answers, [q.id]: oi })} />
                    <span className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border-2 ${sel ? 'border-violet' : 'border-night/30'}`}>{sel && <span className="h-2.5 w-2.5 rounded-full bg-violet" />}</span>
                    <span className="flex-1 text-night/90">{o}</span>
                    {result && oi === q.answer && <CheckCircle2 className="h-5 w-5 text-teal" aria-label="Correct answer" />}
                    {result && sel && oi !== q.answer && <XCircle className="h-5 w-5 text-red-500" aria-label="Your answer was wrong" />}
                  </label>
                )
              })}
            </div>
            {result && <p className="mt-3 rounded-xl bg-night/5 p-3 text-sm text-night/80">{q.explain}</p>}
          </fieldset>
        ))}
      </div>
      {!result ? (
        <div className="mt-6"><Button onClick={submit} disabled={Object.keys(answers).length < qs.length}>Submit answers</Button>{Object.keys(answers).length < qs.length && <span className="ml-3 text-sm text-night/60">Answer all questions to submit.</span>}</div>
      ) : (
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className={`mt-6 rounded-3xl p-7 text-white ${result.passed ? 'bg-gradient-to-br from-teal-500 to-violet-600' : 'bg-gradient-to-br from-night to-fuchsia'}`}>
          <div className="flex items-center gap-4">{result.passed ? <PartyPopper className="h-10 w-10" aria-hidden /> : <RotateCcw className="h-10 w-10" aria-hidden />}
            <div><p className="text-2xl font-extrabold">{result.passed ? 'You passed!' : 'Not quite yet'}</p><p>You scored {result.score} out of {qs.length} ({result.percent}%).</p></div></div>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button variant="light" onClick={() => { setResult(null); setAnswers({}) }}><RotateCcw className="h-4 w-4" aria-hidden />Retake quiz</Button>
            {result.passed && <LinkButton to={`/learn/${course.slug}/assignment`} variant="ghost">Continue to assignment</LinkButton>}
          </div>
        </motion.div>
      )}
    </div>
  )
}

function Assignment({ course }: { course: Course }) {
  const { data, submit } = useLearning()
  const existing = data.submissions.find((s) => s.courseSlug === course.slug)
  const [text, setText] = useState(existing?.text ?? '')
  const [saved, setSaved] = useState(false)
  const cert = !!data.certificates[course.slug]

  return (
    <div>
      <h1 className="text-3xl font-extrabold text-night">{course.assignment.title}</h1>
      <div className="card-shadow mt-5 rounded-3xl bg-white p-7">
        <p className="leading-relaxed text-night/80">{course.assignment.brief}</p>
        <h2 className="mt-5 text-sm font-bold uppercase tracking-wide text-night/60">Checklist</h2>
        <ul className="mt-2 space-y-2">{course.assignment.checklist.map((c) => (<li key={c} className="flex gap-2 text-night/80"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-amber" aria-hidden />{c}</li>))}</ul>
      </div>
      <form className="mt-5" onSubmit={(e) => { e.preventDefault(); submit({ courseSlug: course.slug, text: text.trim(), at: new Date().toISOString() }); setSaved(true) }}>
        <label htmlFor="work" className="mb-2 block font-semibold text-night">Your work</label>
        <textarea id="work" required minLength={20} rows={10} value={text} onChange={(e) => { setText(e.target.value); setSaved(false) }} className="w-full rounded-3xl border border-night/15 bg-white p-5 outline-none focus:border-violet focus:ring-4 focus:ring-violet/15" />
        <div className="mt-4 flex flex-wrap items-center gap-4">
          <Button type="submit">{existing ? 'Update submission' : 'Submit assignment'}</Button>
          {(saved || existing) && <span className="flex items-center gap-2 text-sm font-semibold text-teal" role="status"><CheckCircle2 className="h-5 w-5" aria-hidden />Submitted {existing && new Date(existing.at).toLocaleDateString()}</span>}
        </div>
      </form>
      {cert && (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-gradient-to-br from-violet to-fuchsia p-6 text-white">
          <div className="flex items-center gap-4"><Award className="h-10 w-10" aria-hidden /><div><p className="text-xl font-extrabold">Your certificate is ready</p><p className="text-white/85">You completed every part of this course.</p></div></div>
          <LinkButton to={`/certificates/${course.slug}`} variant="light">View certificate</LinkButton>
        </motion.div>
      )}
    </div>
  )
}
