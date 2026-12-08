import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useEffect, useState, type MouseEvent } from 'react'
import { Button } from './Button'
import { Logo } from './Logo'
import { NAV_LINKS, WHATSAPP_URL } from '../lib/constants'
import { COUT } from '../lib/motion'

function scrollToHash(href: string) {
  const id = href.replace('#', '')
  const el = document.getElementById(id)
  if (!el) return
  const headerOffset = 104
  const top = el.getBoundingClientRect().top + window.scrollY - headerOffset
  window.scrollTo({ top, behavior: 'smooth' })
}

type HeaderProps = { ready?: boolean }

export function Header({ ready = true }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!ready) return
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open, ready])

  const handleNavClick =
    (href: string) => (event: MouseEvent<HTMLAnchorElement>) => {
      event.preventDefault()
      setOpen(false)
      document.body.style.overflow = ''
      window.setTimeout(() => {
        scrollToHash(href)
        window.history.replaceState(null, '', href)
      }, 50)
    }

  const solid = scrolled || open

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`mx-auto max-w-[1440px] px-4 transition-[padding] duration-500 md:px-8 ${
          solid ? 'pt-3' : 'pt-0'
        }`}
      >
        <div
          className={`flex h-[84px] items-center justify-between px-4 transition-all duration-500 md:px-10 ${
            solid
              ? 'rounded-2xl bg-cream/90 shadow-[0_12px_40px_rgba(36,51,40,0.1)] ring-1 ring-forest/8 backdrop-blur-xl'
              : 'rounded-none bg-transparent shadow-none ring-0'
          }`}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={ready ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.45, delay: 0, ease: COUT }}
          >
            <Logo tone="dark" />
          </motion.div>

          <nav className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((link, index) => (
              <motion.a
                key={link.href}
                href={link.href}
                className="nav-link text-[13px] font-medium tracking-[0.01em] text-forest/70 transition-colors duration-300 hover:text-forest"
                onClick={handleNavClick(link.href)}
                initial={{ opacity: 0 }}
                animate={ready ? { opacity: 1 } : { opacity: 0 }}
                transition={{
                  duration: 0.4,
                  delay: ready ? 0.04 + index * 0.03 : 0,
                  ease: COUT,
                }}
              >
                {link.label}
              </motion.a>
            ))}
            <motion.div
              initial={{ opacity: 0 }}
              animate={ready ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.4, delay: ready ? 0.12 : 0, ease: COUT }}
            >
              <Button href={WHATSAPP_URL} variant="dark" external>
                Fale comigo
              </Button>
            </motion.div>
          </nav>

          <motion.button
            type="button"
            className="rounded-full p-2 text-forest transition-colors hover:bg-forest/5 lg:hidden"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            onClick={() => setOpen((value) => !value)}
            initial={{ opacity: 0 }}
            animate={ready ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.4, delay: ready ? 0.06 : 0, ease: COUT }}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </motion.button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            className="mx-4 mt-2 flex flex-col gap-1 overflow-hidden rounded-2xl border border-forest/10 bg-cream/95 px-5 py-6 backdrop-blur-xl lg:hidden"
            initial={{ height: 0, opacity: 0, y: -8 }}
            animate={{ height: 'auto', opacity: 1, y: 0 }}
            exit={{ height: 0, opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: COUT }}
          >
            {NAV_LINKS.map((link, index) => (
              <motion.a
                key={link.href}
                href={link.href}
                className="rounded-xl px-3 py-3 text-base text-forest transition-colors hover:bg-forest/5"
                onClick={handleNavClick(link.href)}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 * index }}
              >
                {link.label}
              </motion.a>
            ))}
            <div className="pt-3">
              <Button href={WHATSAPP_URL} variant="dark" external className="w-fit">
                Fale comigo
              </Button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
