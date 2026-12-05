import { motion } from 'framer-motion'
import { Button } from './Button'
import { WHATSAPP_URL } from '../lib/constants'

export function Hero() {
  return (
    <section
      id="topo"
      className="relative min-h-[100svh] overflow-hidden bg-forest"
    >
      <img
        src="/assets/hero.webp"
        alt="Leone Andrei em consultório, lendo um livro"
        className="absolute inset-0 size-full object-cover object-[68%_center] opacity-90"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-forest/85 via-forest/40 to-transparent md:via-forest/30" />

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1440px] flex-col justify-center px-6 pb-32 pt-28 md:px-[102px] md:pb-40">
        <motion.div
          className="flex max-w-[629px] flex-col gap-8"
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1 className="font-display text-[40px] leading-[0.96] text-cream-soft md:text-[56px]">
            Psicoterapia para entender{' '}
            <span className="text-accent">o que está por trás</span> do que você
            sente
          </h1>

          <div className="flex max-w-[508px] flex-col gap-3 text-base font-extralight leading-snug text-cream-soft">
            <p>
              Nem sempre é fácil explicar o que está acontecendo. Às vezes, você
              sabe que não está bem, mas não sabe exatamente por quê.
            </p>
            <p>
              A psicanálise pode ser um espaço para parar, falar e começar a
              olhar para tudo isso com mais cuidado.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button href={WHATSAPP_URL} external>
              Agendar conversa gratuita
            </Button>
            <Button href="#como-funciona" variant="ghost">
              Como funciona?
            </Button>
          </div>
        </motion.div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 leading-[0]">
        <svg
          viewBox="0 0 1440.5 48"
          preserveAspectRatio="none"
          className="block h-10 w-full md:h-14"
          aria-hidden
        >
          <path
            d="M0 48V16.14C125 -14.94 615 6.58 726.5 17.08C796.08 23.63 1318.5 48.16 1440.5 17.08V48H0Z"
            fill="#F1EBDE"
          />
        </svg>
      </div>
    </section>
  )
}
