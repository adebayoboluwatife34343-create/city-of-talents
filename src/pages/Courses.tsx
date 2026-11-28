import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { PageHeader, Reveal } from '../components/ui'
import { CourseCard } from '../components/CourseCard'
import { courses } from '../data/courses'
import { useLearning } from '../lib/learning'
import { useAuth } from '../lib/auth'

export default function Courses() {
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('All')
  const { user } = useAuth()
  const { progress, data } = useLearning()
  const cats = ['All', ...Array.from(new Set(courses.map((c) => c.category)))]
  const list = useMemo(() => courses.filter((c) => (cat === 'All' || c.category === cat) && (c.title + c.tagline + c.description).toLowerCase().includes(q.toLowerCase())), [q, cat])

  return (
    <>
      <PageHeader eyebrow="Course catalogue" title={<>Find your next <span className="grad-text">skill</span></>}>
        Pick a course, learn at your own pace and earn a certificate when you finish.
      </PageHeader>
      <div className="mx-auto -mt-8 max-w-6xl px-5 pb-24">
        <div className="glass card-shadow relative z-10 flex flex-col gap-4 rounded-3xl p-4 md:flex-row md:items-center">
          <label className="relative flex-1">
            <span className="sr-only">Search courses</span>
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-night/50" aria-hidden />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search courses" className="w-full rounded-2xl border border-night/10 bg-white py-3 pl-12 pr-4 outline-none focus:border-violet" />
          </label>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
            {cats.map((c) => (
              <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c} className={`rounded-full px-4 py-2 text-sm font-semibold transition ${cat === c ? 'grad-bg text-white shadow-md' : 'bg-white text-night hover:bg-violet/10'}`}>{c}</button>
            ))}
          </div>
        </div>
        <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {list.map((c, i) => (<Reveal key={c.slug} delay={i * 0.06}><CourseCard course={c} percent={user && data.enrolled.includes(c.slug) ? progress(c).percent : undefined} /></Reveal>))}
        </div>
        {list.length === 0 && <p className="mt-16 text-center text-night/60">No courses match your search. Try a different word.</p>}
      </div>
    </>
  )
}
