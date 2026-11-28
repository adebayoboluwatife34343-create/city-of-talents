import { useEffect, useRef, useState } from 'react'
import { Maximize, Pause, Play, Volume2, VolumeX } from 'lucide-react'

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`

export function VideoPlayer({ src, poster, onEnded }: { src: string; poster?: string; onEnded?: () => void }) {
  const v = useRef<HTMLVideoElement>(null)
  const box = useRef<HTMLDivElement>(null)
  const [playing, setPlaying] = useState(false)
  const [t, setT] = useState(0)
  const [dur, setDur] = useState(0)
  const [muted, setMuted] = useState(false)
  const [rate, setRate] = useState(1)

  useEffect(() => { setPlaying(false); setT(0) }, [src])
  const toggle = () => { const e = v.current; if (!e) return; e.paused ? void e.play() : e.pause() }

  return (
    <div ref={box} className="group relative overflow-hidden rounded-3xl bg-ink shadow-2xl">
      <video
        ref={v} key={src} src={src} poster={poster} playsInline preload="metadata" className="aspect-video w-full cursor-pointer object-cover" onClick={toggle}
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => setT(e.currentTarget.currentTime)} onLoadedMetadata={(e) => setDur(e.currentTarget.duration)}
        onEnded={() => { setPlaying(false); onEnded?.() }} aria-label="Lesson video"
      />
      {!playing && (
        <button onClick={toggle} className="absolute inset-0 grid place-items-center bg-night/30" aria-label="Play video">
          <span className="grad-bg grid h-20 w-20 animate-float place-items-center rounded-full shadow-2xl shadow-fuchsia-500/40"><Play className="ml-1 h-9 w-9 fill-white text-white" aria-hidden /></span>
        </button>
      )}
      <div className="absolute inset-x-0 bottom-0 flex items-center gap-3 bg-gradient-to-t from-ink/90 to-transparent px-4 pb-3 pt-10 text-white">
        <button onClick={toggle} aria-label={playing ? 'Pause' : 'Play'} className="rounded-full p-1.5 hover:bg-white/15">{playing ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}</button>
        <input type="range" min={0} max={dur || 1} step={0.1} value={t} onChange={(e) => { if (v.current) v.current.currentTime = +e.target.value }} aria-label="Seek" className="h-1.5 flex-1 cursor-pointer accent-fuchsia-500" />
        <span className="w-24 text-right text-xs tabular-nums">{fmt(t)} / {fmt(dur)}</span>
        <button onClick={() => { const n = rate === 1 ? 1.5 : rate === 1.5 ? 2 : rate === 2 ? 0.75 : 1; setRate(n); if (v.current) v.current.playbackRate = n }} className="rounded-full px-2 py-1 text-xs font-bold hover:bg-white/15" aria-label={`Playback speed ${rate}x`}>{rate}x</button>
        <button onClick={() => { setMuted(!muted); if (v.current) v.current.muted = !muted }} aria-label={muted ? 'Unmute' : 'Mute'} className="rounded-full p-1.5 hover:bg-white/15">{muted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}</button>
        <button onClick={() => void box.current?.requestFullscreen?.()} aria-label="Fullscreen" className="rounded-full p-1.5 hover:bg-white/15"><Maximize className="h-5 w-5" /></button>
      </div>
    </div>
  )
}
