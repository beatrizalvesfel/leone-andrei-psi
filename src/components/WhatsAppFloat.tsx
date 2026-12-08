import { motion } from 'framer-motion'
import { WHATSAPP_URL } from '../lib/constants'

export function WhatsAppFloat() {
  return (
    <motion.a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar no WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex size-[54px] items-center justify-center rounded-full bg-whatsapp shadow-[0_12px_40px_rgba(37,211,102,0.35)] md:bottom-10 md:right-10"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.1, type: 'spring', stiffness: 260, damping: 18 }}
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
  )
}
