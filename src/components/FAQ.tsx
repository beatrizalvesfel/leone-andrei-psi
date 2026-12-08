import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { FadeIn } from './FadeIn'
import { Button } from './Button'
import { FAQ_ITEMS, WHATSAPP_URL } from '../lib/constants'

function FaqItem({
  question,
  answer,
  isOpen,
  onToggle,
}: {
  question: string
  answer: string
  isOpen: boolean
  onToggle: () => void
}) {
  return (
    <div className="border-t border-forest/15 last:border-b">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 py-8 text-left transition-colors duration-300 hover:text-forest md:py-9"
        aria-expanded={isOpen}
      >
        <span className="font-display text-lg leading-[1.15] tracking-[-0.01em] text-forest md:text-[22px]">
          {question}
        </span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="flex size-9 shrink-0 items-center justify-center rounded-full border border-forest/15 bg-cream-light/60"
        >
          <ChevronDown className="size-4 text-forest" strokeWidth={1.5} />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="max-w-[560px] pb-8 pr-8 text-sm font-light leading-[1.7] text-forest/70 md:text-[15px]">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="duvidas" className="section-pad bg-cream">
      <div className="mx-auto grid max-w-[1440px] items-start gap-14 px-6 md:grid-cols-[minmax(0,380px)_1fr] md:gap-20 md:px-[102px]">
        <FadeIn direction="left" className="flex flex-col items-center gap-6 text-center md:sticky md:top-32 md:items-start md:text-left">
          <h2 className="font-display text-[36px] leading-[1.05] tracking-[-0.01em] md:text-[50px]">
            <span className="text-accent">Ainda com</span> dúvidas?
          </h2>
          <p className="max-w-[335px] text-sm font-light leading-[1.6] text-forest/75 md:text-[15px]">
            Se a pergunta não estiver aqui, é só me chamar. Vou adorar conversar.
          </p>
          <Button href={WHATSAPP_URL} variant="dark" external className="w-fit">
            Falar por Whatsapp
          </Button>
        </FadeIn>

        <FadeIn
          direction="right"
          delay={0.1}
          className="w-full max-w-[680px] justify-self-end"
        >
          {FAQ_ITEMS.map((item, index) => (
            <FaqItem
              key={item.question}
              question={item.question}
              answer={item.answer}
              isOpen={openIndex === index}
              onToggle={() =>
                setOpenIndex((current) => (current === index ? null : index))
              }
            />
          ))}
        </FadeIn>
      </div>
    </section>
  )
}
