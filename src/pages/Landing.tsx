import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Award, BookOpenCheck, ClipboardList, LineChart, PlayCircle, UserPlus, Search, GraduationCap, ArrowRight, MapPin } from 'lucide-react'
import { LinkButton, Reveal } from '../components/ui'
import { CourseCard } from '../components/CourseCard'
import { courses } from '../data/courses'

const features = [
  { icon: PlayCircle, title: 'Video lessons', text: 'Watch short, clear lessons at your own pace and pick up exactly where you stopped.', c: 'from-violet-500 to-fuchsia-500' },
  { icon: BookOpenCheck, title: 'Quizzes', text: 'Check what you have learned with instant feedback and an explanation for every answer.', c: 'from-fuchsia-500 to-amber-500' },
  { icon: ClipboardList, title: 'Assignments', text: 'Put your skills to work with practical tasks you submit right on the platform.', c: 'from-amber-500 to-teal-500' },
  { icon: LineChart, title: 'Progress tracking', text: 'See your journey on a personal dashboard that grows with every lesson you finish.', c: 'from-teal-500 to-sky-500' },
  { icon: Award, title: 'Certificates', text: 'Finish a course and receive a certificate with your name that you can print and share.', c: 'from-sky-500 to-violet-500' },
  { icon: GraduationCap, title: 'Your own profile', text: 'Keep your details, your courses and your achievements together in one place.', c: 'from-violet-500 to-teal-500' },
]
const steps = [
  { icon: UserPlus, t: 'Create your account', d: 'Sign up in under a minute with your email.' },
  { icon: Search, t: 'Choose a course', d: 'Browse the catalogue and enrol in what fits you.' },
  { icon: PlayCircle, t: 'Learn and practise', d: 'Watch lessons, take quizzes and submit assignments.' },
  { icon: Award, t: 'Get your certificate', d: 'Complete everything and download your certificate.' },
]
const strip = ['lab-laptops', 'creative-group', 'field-crew', 'studio', 'set-interview', 'lab-focus', 'outdoor', 'creative-work', 'camera-op', 'location']
const mosaic = [
  { i: 'graduation', cls: 'col-span-2 row-span-2', label: 'Celebrating achievement' },
  { i: 'lab-class', cls: '', label: 'Learning together' },
  { i: 'field-shoot', cls: '', label: 'Learning on location' },
  { i: 'studio', cls: '', label: 'Studio sessions' },
  { i: 'creative-work', cls: 'col-span-2', label: 'Hands-on creativity' },
  { i: 'ceremony', cls: 'col-span-2', label: 'Our community' },
]

export default function Landing() {
  const hero = useRef(null)
  const { scrollYProgress } = useScroll({ target: hero, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <>
      <section ref={hero} className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-night">
        <motion.img src="/img/hero-set.webp" alt="" style={{ y }} className="absolute inset-0 -z-20 h-[120%] w-full object-cover opacity-80" fetchPriority="high" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-night/90 via-night/60 to-violet/40" />
        <div className="absolute -left-24 top-24 -z-10 h-96 w-96 animate-blob rounded-full bg-violet/60 blur-3xl" aria-hidden />
        <div className="absolute -right-24 bottom-10 -z-10 h-96 w-96 animate-blob rounded-full bg-fuchsia/40 blur-3xl" style={{ animationDelay: '-7s' }} aria-hidden />
        <div className="absolute left-1/3 top-1/2 -z-10 h-72 w-72 animate-blob rounded-full bg-amber/25 blur-3xl" style={{ animationDelay: '-12s' }} aria-hidden />

        <motion.div style={{ opacity: fade }} className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 pb-16 pt-32 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="glass-dark mb-6 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-white">
              <MapPin className="h-4 w-4 text-amber" aria-hidden /> Ibadan, Oyo State, Nigeria
            </motion.p>
            <motion.h1 initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.8 }} className="text-5xl font-extrabold leading-[1.05] text-white sm:text-6xl lg:text-7xl">
              Learn it. Create it. <span className="grad-text">Become the talent.</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.8 }} className="mt-6 max-w-xl text-lg text-white/80">
              The City of Talents online academy brings video lessons, quizzes, assignments and certificates together in one beautiful place, so you can grow your skills from anywhere.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.8 }} className="mt-9 flex flex-wrap gap-4">
              <LinkButton to="/signup">Start learning <ArrowRight className="h-4 w-4" aria-hidden /></LinkButton>
              <LinkButton to="/courses" variant="light">Browse courses</LinkButton>
            </motion.div>
          </div>

          <div className="relative hidden h-[460px] lg:block" aria-hidden>
            <motion.div initial={{ opacity: 0, scale: 0.9, rotate: -6 }} animate={{ opacity: 1, scale: 1, rotate: -5 }} transition={{ delay: 0.3, duration: 0.9 }} className="absolute left-0 top-4 w-64 animate-float overflow-hidden rounded-3xl border-4 border-white/70 shadow-2xl">
              <img src="/img/lab-laptops-sm.webp" alt="" className="aspect-[4/5] w-full object-cover" />
            </motion.div>
            <motion.div initial={{ opacity: 0, scale: 0.9, rotate: 8 }} animate={{ opacity: 1, scale: 1, rotate: 6 }} transition={{ delay: 0.5, duration: 0.9 }} className="absolute right-0 top-24 w-60 animate-float overflow-hidden rounded-3xl border-4 border-white/70 shadow-2xl" style={{ animationDelay: '-3s' }}>
              <img src="/img/creative-group-sm.webp" alt="" className="aspect-square w-full object-cover" />
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }} className="glass absolute bottom-6 left-10 flex items-center gap-3 rounded-2xl px-5 py-4 shadow-xl">
              <span className="grad-bg grid h-11 w-11 place-items-center rounded-xl"><Award className="h-6 w-6 text-white" /></span>
              <span className="text-sm font-semibold text-night">Certificate<br /><span className="font-normal text-night/60">on every course</span></span>
            </motion.div>
          </div>
        </motion.div>
      </section>

      <section className="overflow-hidden bg-white py-6" aria-hidden>
        <div className="flex w-max animate-marquee gap-4">
          {[...strip, ...strip].map((s, i) => (
            <img key={i} src={`/img/${s}-sm.webp`} alt="" loading="lazy" className="h-28 w-44 rounded-2xl object-cover sm:h-36 sm:w-56" />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-24">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-fuchsia">Everything you need</p>
          <h2 className="mt-3 text-4xl font-extrabold text-night sm:text-5xl">One place to learn, practise and <span className="grad-text">shine</span></h2>
        </Reveal>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.07}>
              <motion.div whileHover={{ y: -6 }} className="card-shadow h-full rounded-3xl bg-white p-7">
                <span className={`mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br ${f.c} text-white shadow-lg`}><f.icon className="h-6 w-6" aria-hidden /></span>
                <h3 className="text-xl font-bold text-night">{f.title}</h3>
                <p className="mt-2 text-night/70">{f.text}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden bg-gradient-to-b from-violet/10 via-fuchsia/5 to-cream py-24">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-violet">How it works</p>
            <h2 className="mt-3 text-4xl font-extrabold text-night sm:text-5xl">From first click to certificate</h2>
          </Reveal>
          <ol className="mt-14 grid gap-6 md:grid-cols-4">
            {steps.map((s, i) => (
              <Reveal key={s.t} delay={i * 0.1}>
                <li className="glass relative h-full rounded-3xl p-6">
                  <div className="mb-4 flex h-14 items-center justify-between">
                    <s.icon className="h-8 w-8 text-violet" aria-hidden />
                    <span className="font-display text-5xl font-black leading-none text-violet/20">{i + 1}</span>
                  </div>
                  <h3 className="text-lg font-bold text-night">{s.t}</h3>
                  <p className="mt-1 text-sm text-night/70">{s.d}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-24">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-amber">Courses</p>
            <h2 className="mt-3 text-4xl font-extrabold text-night sm:text-5xl">Start with a course</h2>
          </div>
          <LinkButton to="/courses" variant="outline">See all courses <ArrowRight className="h-4 w-4" aria-hidden /></LinkButton>
        </Reveal>
        <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {courses.slice(0, 3).map((c, i) => (<Reveal key={c.slug} delay={i * 0.1}><CourseCard course={c} /></Reveal>))}
        </div>
      </section>

      <section className="bg-night py-24">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-teal">Our community</p>
            <h2 className="mt-3 text-4xl font-extrabold text-white sm:text-5xl">Real people. Real talent. <span className="grad-text">Real work.</span></h2>
          </Reveal>
          <div className="mt-12 grid auto-rows-[150px] grid-cols-2 gap-3 sm:auto-rows-[190px] md:grid-cols-4">
            {mosaic.map((m, i) => (
              <Reveal key={m.i} delay={i * 0.06} y={20} className={m.cls}>
                <motion.figure whileHover={{ scale: 1.02 }} className="group relative h-full overflow-hidden rounded-3xl">
                  <img src={`/img/${m.i}.webp`} alt={m.label} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-night/90 to-transparent p-4 pt-10 text-sm font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100">{m.label}</figcaption>
                </motion.figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden py-28">
        <img src="/img/graduation.webp" alt="" loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-night/95 via-violet/80 to-fuchsia/70" />
        <Reveal className="mx-auto max-w-3xl px-5 text-center">
          <h2 className="text-4xl font-extrabold text-white sm:text-5xl">Your talent deserves a city to grow in.</h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-white/85">Create your account and take your first lesson today.</p>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <LinkButton to="/signup" variant="light">Create your account</LinkButton>
            <LinkButton to="/courses" variant="ghost">Explore courses</LinkButton>
          </div>
        </Reveal>
      </section>
    </>
  )
}
