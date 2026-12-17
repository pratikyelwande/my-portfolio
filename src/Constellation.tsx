import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Pause, Play } from 'lucide-react'
import { projects } from './portfolio'

type Scene = ReturnType<typeof import('./scene').startScene>

function Planet() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const scene = useRef<Scene | null>(null)
  const [active, setActive] = useState(false)
  const [ready, setReady] = useState(false)
  const [paused, setPaused] = useState(false)
  const pausedRef = useRef(false)

  useEffect(() => {
    if (!('IntersectionObserver' in window) || !('ResizeObserver' in window)) return
    const el = canvas.current!
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let visible = false
    let disposed = false
    let loading = false
    let lost = false
    function clear() {
      scene.current?.dispose()
      scene.current = null
      setReady(false)
    }
    async function sync() {
      if (disposed || lost) return
      if (reduced.matches) return clear()
      const active = visible && !document.hidden
      setActive(active)
      if (scene.current) return scene.current.setActive(active && !pausedRef.current)
      if (!active || loading) return
      loading = true
      try {
        const gl = el.getContext('webgl2', { alpha: true })
        if (!gl) return
        const { startScene } = await import('./scene')
        if (disposed || reduced.matches || lost) return
        scene.current = startScene(el, gl)
        setReady(true)
        scene.current.setActive(visible && !document.hidden && !pausedRef.current)
      } catch {
        // Keep the static first frame if the GPU or the scene module fails.
        clear()
      } finally {
        loading = false
      }
    }
    function contextLost() {
      lost = true
      clear()
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      void sync()
    })
    observer.observe(el)
    reduced.addEventListener('change', sync)
    document.addEventListener('visibilitychange', sync)
    el.addEventListener('webglcontextlost', contextLost)
    return () => {
      disposed = true
      observer.disconnect()
      reduced.removeEventListener('change', sync)
      document.removeEventListener('visibilitychange', sync)
      el.removeEventListener('webglcontextlost', contextLost)
      clear()
    }
  }, [])

  function toggle() {
    pausedRef.current = !paused
    setPaused(!paused)
    scene.current?.setActive(paused)
  }

  return (
    <>
      <div className="planet" aria-hidden="true">
        {!ready && <img src="./planet.webp" alt="" width="720" height="720" />}
        <canvas ref={canvas} style={{ visibility: ready ? 'visible' : 'hidden' }} />
      </div>
      <Orbits front running={ready && active && !paused} />
      {ready && (
        <button
          className="motion"
          type="button"
          onClick={toggle}
          aria-label={paused ? 'Play animation' : 'Pause animation'}
        >
          {paused ? <Play size={15} /> : <Pause size={15} />}
        </button>
      )}
    </>
  )
}

// Both halves of each orbit are drawn separately for depth around the globe.
const tracks = [
  { rx: 367, ry: 136, tilt: -26 },
  { rx: 323, ry: 169, tilt: 37 },
  { rx: 280, ry: 240, tilt: -52 },
]

function Orbits({ front = false, running = false }: { front?: boolean; running?: boolean }) {
  return (
    <svg className={front ? 'orbits front' : 'orbits'} viewBox="0 0 700 600" aria-hidden="true">
      {tracks.map(({ rx, ry, tilt }, i) => (
        <g key={tilt} transform={`translate(350 300) rotate(${tilt})`}>
          <path
            d={`M-${rx} 0 A${rx} ${ry} 0 0 ${front ? 0 : 1} ${rx} 0`}
            stroke={i === 0 ? '#9ff5da' : '#c9c9ee'}
            opacity={i === 2 ? 0.38 : 0.52}
            strokeWidth={i === 0 ? 1.1 : 0.8}
            strokeDasharray={i === 2 ? '3 6' : undefined}
            fill="none"
          />
          {front && i < 2 && (
            <path
              className="orbit-trace"
              d={`M-${rx} 0 A${rx} ${ry} 0 0 0 ${rx} 0`}
              style={{ animationPlayState: running ? 'running' : 'paused' }}
              pathLength="1"
              strokeDasharray=".035 .965"
              strokeLinecap="round"
              strokeWidth="2"
              stroke={i === 0 ? 'var(--accent)' : 'var(--iris)'}
              fill="none"
            />
          )}
          {[17, 70, 146].map((angle, n) => {
            const t = ((angle + i * 8) * Math.PI) / 180
            return (
              <circle
                key={angle}
                cx={rx * Math.cos(t)}
                cy={(front ? 1 : -1) * ry * Math.sin(t)}
                r={n === i ? 3.6 : 1.8}
                fill={n === i ? '#e3edff' : '#b3bed1'}
              />
            )
          })}
        </g>
      ))}
    </svg>
  )
}

export function Constellation() {
  const [dismissed, setDismissed] = useState(false)
  // Hovered labels can cover the illustration even when focus is elsewhere.
  useEffect(() => {
    function dismiss(event: KeyboardEvent) {
      if (event.key === 'Escape') setDismissed(true)
    }
    document.addEventListener('keydown', dismiss)
    return () => document.removeEventListener('keydown', dismiss)
  }, [])

  return (
    <nav className="constellation" aria-label="Project constellation">
      <div className="stars" aria-hidden="true" />
      <Orbits />
      <Planet />
      {projects.slice(0, 3).map((project, index) => (
        <a
          key={project.id}
          href={`#${project.id}`}
          aria-label={`0${index + 1} ${project.name}`}
          className={`node node-${index + 1}${dismissed ? ' dismissed' : ''}`}
          onFocus={() => setDismissed(false)}
          onPointerEnter={() => setDismissed(false)}
        >
          <span className="beacon" />
          <span className="node-label">
            <span className="number">0{index + 1}</span>{' '}
            <span className="short">{project.shortName}</span>
            <span className="full">{project.name}</span>
            <ArrowUpRight size={13} />
          </span>
        </a>
      ))}
    </nav>
  )
}
