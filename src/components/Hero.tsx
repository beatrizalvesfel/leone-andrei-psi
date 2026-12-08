import { motion } from 'framer-motion'
import { HERO_IMAGE, HERO_PLATE_CLASS } from '../lib/hero'
import { COUT } from '../lib/motion'

type HeroProps = {
  ready?: boolean
}

const soft = { duration: 0.55, ease: COUT } as const

export function Hero({ ready = true }: HeroProps) {
  return (
    <section
      id="topo"
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-cream"
    >
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col items-center px-6 pb-10 pt-[8.5rem] md:px-16 md:pt-[9.5rem] lg:px-24">
        <motion.p
          className="mt-6 max-w-[22rem] text-center text-[13px] font-light leading-[1.55] text-forest/55 md:mt-10 md:text-[14px]"
          initial={{ opacity: 0, y: 6 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
          transition={{ ...soft, delay: 0 }}
        >
          Psicoterapia para entender
          <br />
          o que a angústia tenta dizer.
        </motion.p>

        <motion.h1
          className="relative z-20 mt-6 whitespace-nowrap text-center font-display text-[clamp(2.75rem,9.5vw,7rem)] leading-none tracking-[-0.035em] text-forest md:mt-8"
          initial={{ opacity: 0, y: 10 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ ...soft, delay: 0.04 }}
        >
          O que está <span className="text-accent">por trás</span>
        </motion.h1>

        <motion.div
          id="hero-plate"
          className={`${HERO_PLATE_CLASS} z-10 mt-[-1.6rem] md:mt-[-2.4rem]`}
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
        >
          <img
            src={HERO_IMAGE}
            alt=""
            className="absolute inset-0 size-full object-cover object-[center_35%]"
            fetchPriority="high"
            decoding="async"
          />
        </motion.div>

      </div>
    </section>
  )
}
