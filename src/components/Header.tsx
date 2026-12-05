import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useEffect, useState, type MouseEvent } from 'react'
import { Button } from './Button'
import { Logo } from './Logo'
import { NAV_LINKS, WHATSAPP_URL } from '../lib/constants'

function scrollToHash(href: string) {
  const id = href.replace('#', '')
  const el = document.getElementById(id)
  if (!el) return

  const headerOffset = 92
  const top = el.getBoundingClientRect().top + window.scrollY - headerOffset

  window.scrollTo({ top, behavior: 'smooth' })
}

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const handleNavClick = (href: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
    setOpen(false)
    document.body.style.overflow = ''

    // Espera o menu fechar e o overflow liberar antes de scrollar
    window.setTimeout(() => {
      scrollToHash(href)
      window.history.replaceState(null, '', href)
    }, 50)
  }

  return (
    <motion.header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled || open ? 'bg-forest/95 backdrop-blur-md' : 'bg-transparent'
      }`}
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="mx-auto flex h-[92px] max-w-[1440px] items-center justify-between px-6 md:px-[102px]">
        <Logo />

        <nav className="hidden items-center gap-[22px] lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-white transition-opacity duration-300 hover:opacity-70"
              onClick={handleNavClick(link.href)}
            >
              {link.label}
            </a>
          ))}
          <Button href={WHATSAPP_URL} external>
            Fale comigo
          </Button>
        </nav>

        <button
          type="button"
          className="text-cream-soft lg:hidden"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            className="flex flex-col gap-6 overflow-hidden bg-forest px-6 pb-10 lg:hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-base text-white"
                onClick={handleNavClick(link.href)}
              >
                {link.label}
              </a>
            ))}
            <Button href={WHATSAPP_URL} external className="w-fit">
              Fale comigo
            </Button>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
