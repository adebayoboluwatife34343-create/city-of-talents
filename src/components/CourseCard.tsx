import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Clock, PlayCircle } from 'lucide-react'
import { totalMinutes, type Course } from '../data/courses'
import { ProgressBar } from './ui'

export function CourseCard({ course, percent }: { course: Course; percent?: number }) {
  return (
    <motion.article whileHover={{ y: -8 }} transition={{ type: 'spring', stiffness: 260, damping: 20 }} className="card-shadow group relative overflow-hidden rounded-3xl bg-white">
      <div className="relative aspect-[16/10] overflow-hidden">
        <img src={course.image.replace('.webp', '-sm.webp')} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
        <div className={`absolute inset-0 bg-gradient-to-t ${course.accent} opacity-30 mix-blend-multiply`} />
        <span className="glass absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-semibold text-night">{course.category}</span>
        {course.sample && <span className="absolute right-4 top-4 rounded-full bg-night/80 px-3 py-1 text-xs font-medium text-white">Sample course</span>}
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-night">
          <Link to={`/courses/${course.slug}`} className="after:absolute after:inset-0">{course.title}</Link>
        </h3>
        <p className="mt-2 text-sm text-night/70">{course.tagline}</p>
        <div className="mt-4 flex items-center gap-4 text-xs font-medium text-night/60">
          <span className="flex items-center gap-1"><PlayCircle className="h-4 w-4" aria-hidden />{course.lessons.length} lessons</span>
          <span className="flex items-center gap-1"><Clock className="h-4 w-4" aria-hidden />{totalMinutes(course)} min</span>
          <span className="rounded-full bg-violet/10 px-2 py-0.5 text-violet">{course.level}</span>
        </div>
        {percent !== undefined && (
          <div className="mt-4">
            <div className="mb-1.5 flex justify-between text-xs font-semibold text-night/70"><span>Progress</span><span>{percent}%</span></div>
            <ProgressBar percent={percent} />
          </div>
        )}
      </div>
    </motion.article>
  )
}
