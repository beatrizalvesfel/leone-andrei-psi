import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useEffect, useState } from 'react'
import { WHATSAPP_URL } from '../lib/constants'

export function WhatsAppFloat() {
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const goTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-center gap-3 md:bottom-10 md:right-10">
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            aria-label="Voltar ao topo"
            onClick={goTop}
            className="flex size-[46px] items-center justify-center rounded-full border border-forest/15 bg-cream/50 text-forest shadow-[0_10px_28px_rgba(36,51,40,0.14)] backdrop-blur-md md:size-[50px]"
            initial={{ scale: 0, opacity: 0, y: 8 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0, opacity: 0, y: 8 }}
            transition={{ type: 'spring', stiffness: 280, damping: 20 }}
            whileHover={{ y: -2, scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            <ChevronDown className="size-4 rotate-180 text-forest" strokeWidth={1.5} />
          </motion.button>
        )}
      </AnimatePresence>

      <motion.a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Conversar no WhatsApp"
        className="flex size-[54px] items-center justify-center rounded-full bg-whatsapp shadow-[0_12px_40px_rgba(37,211,102,0.35)]"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.15, type: 'spring', stiffness: 260, damping: 18 }}
        whileHover={{ y: -3, scale: 1.05 }}
        whileTap={{ scale: 0.96 }}
      >
        <img
          src="/assets/whatsapp.svg"
          alt=""
          width={26}
          height={26}
          className="size-[26px]"
        />
      </motion.a>
    </div>
  )
}
