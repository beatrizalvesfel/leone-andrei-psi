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
    <div className="border-t border-forest/25 last:border-b">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 py-[38px] text-left"
        aria-expanded={isOpen}
      >
        <span className="font-display text-lg leading-[0.96] text-forest md:text-[22px]">
          {question}
        </span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="shrink-0"
        >
          <ChevronDown className="size-6 text-forest" strokeWidth={1.5} />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-8 pr-10 text-sm font-light leading-relaxed text-forest/80 md:text-base">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section id="duvidas" className="bg-cream py-20 md:py-24">
      <div className="mx-auto grid max-w-[1440px] items-start gap-12 px-6 md:grid-cols-[378px_1fr] md:gap-16 md:px-[102px] lg:gap-24">
        <FadeIn direction="left" className="flex flex-col gap-6">
          <h2 className="font-display text-[36px] leading-normal md:text-[46px]">
            <span className="text-accent">Ainda com</span> dúvidas?
          </h2>
          <p className="max-w-[335px] text-sm leading-[1.2] text-forest">
            Se a pergunta não estiver aqui, é só me chamar. Vou adorar conversar.
          </p>
          <Button href={WHATSAPP_URL} variant="dark" external className="w-fit">
            Falar por Whatsapp
          </Button>
        </FadeIn>

        <FadeIn direction="right" delay={0.1} className="w-full max-w-[648px] justify-self-end">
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
