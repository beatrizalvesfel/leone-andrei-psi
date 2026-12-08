import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { COUT } from '../lib/motion'

type PageIntroProps = {
  onComplete: () => void
  /** Dispara quando a tela começa a liberar — UI entra sem esperar o fim */
  onReady?: () => void
}

type PlateBox = {
  top: number
  left: number
  right: number
  bottom: number
}

const REVEAL = [0.45, 0.05, 0.2, 1] as const

function readPlate(): PlateBox | null {
  const el = document.getElementById('hero-plate')
  if (!el) return null
  const r = el.getBoundingClientRect()
  return {
    top: r.top,
    left: r.left,
    right: window.innerWidth - r.right,
    bottom: window.innerHeight - r.bottom,
  }
}

export function PageIntro({ onComplete, onReady }: PageIntroProps) {
  const [phase, setPhase] = useState<'brand' | 'open' | 'clear' | 'gone'>('brand')
  const [plate, setPlate] = useState<PlateBox | null>(null)
  const [viewport, setViewport] = useState({ w: 0, h: 0 })

  useEffect(() => {
    const measure = () => {
      setViewport({ w: window.innerWidth, h: window.innerHeight })
      const box = readPlate()
      if (box) setPlate(box)
    }

    measure()
    const raf = requestAnimationFrame(measure)
    window.addEventListener('resize', measure)

    const openTimer = window.setTimeout(() => {
      measure()
      setPhase('open')
    }, 850)

    const clearTimer = window.setTimeout(() => {
      setPhase('clear')
      onReady?.()
    }, 2000)

    const goneTimer = window.setTimeout(() => setPhase('gone'), 2550)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', measure)
      window.clearTimeout(openTimer)
      window.clearTimeout(clearTimer)
      window.clearTimeout(goneTimer)
    }
  }, [onReady])

  const h = viewport.h || (typeof window !== 'undefined' ? window.innerHeight : 800)
  const w = viewport.w || (typeof window !== 'undefined' ? window.innerWidth : 1200)
  const midY = plate ? plate.top + (h - plate.top - plate.bottom) / 2 : h / 2
  const slit = 2

  const insets =
    phase === 'brand' || !plate
      ? {
          top: Math.max(midY - 140, 0),
          bottom: Math.max(h - midY - 140, 0),
          left: w / 2 - slit / 2,
          right: w / 2 - slit / 2,
        }
      : phase === 'open'
        ? plate
        : { top: 0, left: 0, right: 0, bottom: 0 }

  const showBrand = phase === 'brand'
  const duration = phase === 'brand' ? 0 : phase === 'open' ? 1.1 : 0.5

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {phase !== 'gone' && (
        <motion.div
          key="premium-splash"
          className="pointer-events-none fixed inset-0 z-[100]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: 'linear' }}
        >
          <motion.div
            className="absolute left-0 right-0 top-0 bg-cream"
            initial={false}
            animate={{ height: Math.max(insets.top, 0) }}
            transition={{ duration, ease: REVEAL }}
          />
          <motion.div
            className="absolute bottom-0 left-0 right-0 bg-cream"
            initial={false}
            animate={{ height: Math.max(insets.bottom, 0) }}
            transition={{ duration, ease: REVEAL }}
          />
          <motion.div
            className="absolute left-0 bg-cream"
            initial={false}
            animate={{
              width: Math.max(insets.left, 0),
              top: Math.max(insets.top, 0),
              bottom: Math.max(insets.bottom, 0),
            }}
            transition={{ duration, ease: REVEAL }}
          />
          <motion.div
            className="absolute right-0 bg-cream"
            initial={false}
            animate={{
              width: Math.max(insets.right, 0),
              top: Math.max(insets.top, 0),
              bottom: Math.max(insets.bottom, 0),
            }}
            transition={{ duration, ease: REVEAL }}
          />

          <motion.p
            className="absolute top-1/2 z-10 -translate-y-1/2 text-right font-display text-[clamp(2.75rem,9.5vw,7.75rem)] leading-none tracking-[-0.04em] text-forest-deep"
            style={{ right: 'calc(50% + 0.85em)' }}
            initial={{ opacity: 0, y: 18 }}
            animate={
              showBrand
                ? { opacity: 1, x: 0, y: 0 }
                : { opacity: 0, x: -64, y: 0 }
            }
            transition={{ duration: showBrand ? 0.7 : 0.7, ease: showBrand ? COUT : REVEAL }}
          >
            Leone
          </motion.p>

          <motion.p
            className="absolute top-1/2 z-10 -translate-y-1/2 font-display text-[clamp(2.75rem,9.5vw,7.75rem)] leading-none tracking-[-0.04em] text-forest-deep"
            style={{ left: 'calc(50% + 0.85em)' }}
            initial={{ opacity: 0, y: 18 }}
            animate={
              showBrand
                ? { opacity: 1, x: 0, y: 0 }
                : { opacity: 0, x: 64, y: 0 }
            }
            transition={{
              duration: showBrand ? 0.7 : 0.7,
              delay: showBrand ? 0.04 : 0,
              ease: showBrand ? COUT : REVEAL,
            }}
          >
            Andrei
          </motion.p>

          <motion.p
            className="absolute bottom-[11%] left-1/2 z-10 -translate-x-1/2 text-[10px] font-medium uppercase tracking-[0.36em] text-forest/50"
            initial={{ opacity: 0 }}
            animate={{ opacity: showBrand ? 1 : 0 }}
            transition={{ delay: showBrand ? 0.35 : 0, duration: 0.4, ease: COUT }}
          >
            Psicanalista
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
