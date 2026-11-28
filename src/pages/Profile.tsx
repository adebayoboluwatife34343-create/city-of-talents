import { useState, type FormEvent } from 'react'
import { CheckCircle2, Mail, MapPin, Phone } from 'lucide-react'
import { useAuth } from '../lib/auth'
import { useLearning } from '../lib/learning'
import { Button, PageHeader } from '../components/ui'
import { demoMode } from '../lib/supabase'

export default function Profile() {
  const { user } = useAuth()
  const { data, saveProfile } = useLearning()
  const [p, setP] = useState(data.profile)
  const [saved, setSaved] = useState(false)
  const initials = (user?.name ?? '?').split(' ').map((s) => s[0]).slice(0, 2).join('').toUpperCase()
  const input = 'w-full rounded-2xl border border-night/15 bg-white px-4 py-3 outline-none focus:border-violet focus:ring-4 focus:ring-violet/15'
  const onSubmit = (e: FormEvent) => { e.preventDefault(); saveProfile(p); setSaved(true) }

  return (
    <>
      <PageHeader eyebrow="Profile" title="Your student profile" />
      <div className="mx-auto -mt-10 grid max-w-5xl gap-6 px-5 pb-24 md:grid-cols-[300px_1fr]">
        <div className="glass card-shadow relative z-10 h-fit rounded-3xl p-7 text-center">
          <div className="grad-bg mx-auto grid h-24 w-24 place-items-center rounded-full font-display text-3xl font-extrabold text-white shadow-xl shadow-fuchsia-500/30">{initials}</div>
          <h2 className="mt-4 text-xl font-bold text-night">{user?.name}</h2>
          <ul className="mt-4 space-y-2 text-sm text-night/75">
            <li className="flex items-center justify-center gap-2"><Mail className="h-4 w-4" aria-hidden />{user?.email}</li>
            {p.phone && <li className="flex items-center justify-center gap-2"><Phone className="h-4 w-4" aria-hidden />{p.phone}</li>}
            {p.location && <li className="flex items-center justify-center gap-2"><MapPin className="h-4 w-4" aria-hidden />{p.location}</li>}
          </ul>
          <dl className="mt-6 grid grid-cols-2 gap-3 text-center">
            <div className="rounded-2xl bg-violet/10 p-3"><dt className="text-xs text-night/60">Courses</dt><dd className="font-display text-2xl font-extrabold text-violet">{data.enrolled.length}</dd></div>
            <div className="rounded-2xl bg-fuchsia/10 p-3"><dt className="text-xs text-night/60">Certificates</dt><dd className="font-display text-2xl font-extrabold text-fuchsia">{Object.keys(data.certificates).length}</dd></div>
          </dl>
        </div>
        <form onSubmit={onSubmit} className="card-shadow relative z-10 space-y-5 rounded-3xl bg-white p-7">
          <h2 className="text-xl font-bold text-night">About you</h2>
          <div><label htmlFor="bio" className="mb-1 block text-sm font-semibold text-night">Short bio</label><textarea id="bio" rows={4} value={p.bio} onChange={(e) => { setP({ ...p, bio: e.target.value }); setSaved(false) }} className={input} /></div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div><label htmlFor="phone" className="mb-1 block text-sm font-semibold text-night">Phone</label><input id="phone" type="tel" value={p.phone} onChange={(e) => { setP({ ...p, phone: e.target.value }); setSaved(false) }} className={input} /></div>
            <div><label htmlFor="loc" className="mb-1 block text-sm font-semibold text-night">Location</label><input id="loc" value={p.location} onChange={(e) => { setP({ ...p, location: e.target.value }); setSaved(false) }} className={input} /></div>
          </div>
          <div className="flex items-center gap-4"><Button type="submit">Save profile</Button>{saved && <span role="status" className="flex items-center gap-2 text-sm font-semibold text-teal"><CheckCircle2 className="h-5 w-5" aria-hidden />Saved</span>}</div>
          {demoMode && <p className="rounded-2xl bg-amber/10 p-3 text-xs text-night/70">Preview mode: accounts and progress are stored in this browser only. Connect Supabase to save them online.</p>}
        </form>
      </div>
    </>
  )
}
