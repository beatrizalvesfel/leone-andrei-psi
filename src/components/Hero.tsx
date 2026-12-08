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
      className="relative flex h-[100svh] min-h-[100svh] flex-col overflow-hidden bg-cream"
    >
      <div className="relative z-10 mx-auto flex h-full w-full max-w-[1440px] flex-col items-center justify-end px-5 pb-5 pt-24 md:px-16 md:pb-12 lg:px-24">
        <motion.p
          className="max-w-[20rem] shrink-0 text-center text-[12px] font-light leading-[1.5] text-forest/55 md:max-w-[22rem] md:text-[14px]"
          initial={{ opacity: 0, y: 6 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
          transition={{ ...soft, delay: 0 }}
        >
          Psicoterapia para entender
          <br />
          o que a angústia tenta dizer.
        </motion.p>

        <motion.h1
          className="relative z-20 mt-3 shrink-0 whitespace-nowrap text-center font-display text-[clamp(2.4rem,11vw,7rem)] leading-none tracking-[-0.035em] text-forest md:mt-6"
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
