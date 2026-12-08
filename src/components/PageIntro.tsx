import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { COUT } from '../lib/motion'

type PageIntroProps = {
  onComplete: () => void
  onReady?: () => void
}

type Hole = {
  x: number
  y: number
  w: number
  h: number
}

const REVEAL = [0.45, 0.05, 0.2, 1] as const

function readPlateHole(): Hole | null {
  const el = document.getElementById('hero-plate')
  if (!el) return null
  const r = el.getBoundingClientRect()
  if (r.width < 48 || r.height < 48) return null
  return { x: r.left, y: r.top, w: r.width, h: r.height }
}

function fallbackPlateHole(vw: number, vh: number): Hole {
  const padX = Math.max(16, Math.round(vw * 0.04))
  const padB = Math.max(12, Math.round(vh * 0.02))
  const h = Math.round(vh * 0.7)
  return {
    x: padX,
    y: vh - padB - h,
    w: vw - padX * 2,
    h,
  }
}

/** Fenda vertical no centro da tela (atrás do nome), não na placa */
function brandHole(vw: number, vh: number): Hole {
  const h = Math.min(280, Math.round(vh * 0.32))
  return {
    x: vw / 2 - 1,
    y: vh / 2 - h / 2,
    w: 2,
    h,
  }
}

function fullHole(vw: number, vh: number): Hole {
  return { x: 0, y: 0, w: vw, h: vh }
}

export function PageIntro({ onComplete, onReady }: PageIntroProps) {
  const [phase, setPhase] = useState<'brand' | 'open' | 'clear' | 'gone'>('brand')
  const [plate, setPlate] = useState<Hole | null>(null)
  const [viewport, setViewport] = useState({ w: 0, h: 0 })

  useEffect(() => {
    let alive = true
    let poll: number | undefined

    const measure = () => {
      if (!alive) return
      setViewport({ w: window.innerWidth, h: window.innerHeight })
      const box = readPlateHole()
      if (box) {
        setPlate(box)
        if (poll !== undefined) {
          window.clearInterval(poll)
          poll = undefined
        }
      }
    }

    measure()
    const raf = requestAnimationFrame(() => requestAnimationFrame(measure))
    window.addEventListener('resize', measure)
    poll = window.setInterval(measure, 80)

    const openTimer = window.setTimeout(() => {
      measure()
      setPhase('open')
    }, 900)

    const clearTimer = window.setTimeout(() => {
      if (poll !== undefined) {
        window.clearInterval(poll)
        poll = undefined
      }
      setPhase('clear')
      onReady?.()
    }, 2100)

    const goneTimer = window.setTimeout(() => setPhase('gone'), 2650)

    return () => {
      alive = false
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', measure)
      if (poll !== undefined) window.clearInterval(poll)
      window.clearTimeout(openTimer)
      window.clearTimeout(clearTimer)
      window.clearTimeout(goneTimer)
    }
  }, [onReady])

  const vw = viewport.w || (typeof window !== 'undefined' ? window.innerWidth : 1200)
  const vh = viewport.h || (typeof window !== 'undefined' ? window.innerHeight : 800)
  const target = plate ?? fallbackPlateHole(vw, vh)

  const hole =
    phase === 'brand'
      ? brandHole(vw, vh)
      : phase === 'open'
        ? target
        : fullHole(vw, vh)

  const showBrand = phase === 'brand'
  const duration = phase === 'brand' ? 0 : phase === 'open' ? 1.05 : 0.45

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {phase !== 'gone' && (
        <motion.div
          key="premium-splash"
          className="pointer-events-none fixed inset-0 z-[100]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: 'linear' }}
        >
          <svg
            className="absolute inset-0 size-full"
            width={vw}
            height={vh}
            viewBox={`0 0 ${vw} ${vh}`}
            preserveAspectRatio="none"
            aria-hidden
          >
            <defs>
              <mask id="splash-hole-mask">
                <rect x="0" y="0" width={vw} height={vh} fill="white" />
                <motion.rect
                  initial={false}
                  animate={{
                    x: hole.x,
                    y: hole.y,
                    width: Math.max(hole.w, 0),
                    height: Math.max(hole.h, 0),
                  }}
                  transition={{ duration, ease: REVEAL }}
                  fill="black"
                />
              </mask>
            </defs>
            <rect
              x="0"
              y="0"
              width={vw}
              height={vh}
              fill="#f1ebde"
              mask="url(#splash-hole-mask)"
            />
          </svg>

          <motion.p
            className="absolute top-1/2 z-10 -translate-y-1/2 text-right font-display text-[clamp(2.75rem,9.5vw,7.75rem)] leading-none tracking-[-0.04em] text-forest-deep"
            style={{ right: 'calc(50% + 0.85em)' }}
            initial={{ opacity: 0, y: 14 }}
            animate={
              showBrand
                ? { opacity: 1, x: 0, y: 0 }
                : { opacity: 0, x: -48, y: 0 }
            }
            transition={{ duration: 0.55, ease: showBrand ? COUT : REVEAL }}
          >
            Leone
          </motion.p>

          <motion.p
            className="absolute top-1/2 z-10 -translate-y-1/2 font-display text-[clamp(2.75rem,9.5vw,7.75rem)] leading-none tracking-[-0.04em] text-forest-deep"
            style={{ left: 'calc(50% + 0.85em)' }}
            initial={{ opacity: 0, y: 14 }}
            animate={
              showBrand
                ? { opacity: 1, x: 0, y: 0 }
                : { opacity: 0, x: 48, y: 0 }
            }
            transition={{
              duration: 0.55,
              delay: showBrand ? 0.05 : 0,
              ease: showBrand ? COUT : REVEAL,
            }}
          >
            Andrei
          </motion.p>

          <motion.p
            className="absolute left-1/2 z-10 -translate-x-1/2 text-[10px] font-medium uppercase tracking-[0.36em] text-forest/50"
            style={{ top: 'calc(50% + 4.5rem)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: showBrand ? 1 : 0 }}
            transition={{ delay: showBrand ? 0.3 : 0, duration: 0.35, ease: COUT }}
          >
            Psicanalista
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
