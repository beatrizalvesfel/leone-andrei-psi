import { Logo } from './Logo'
import { CRP, NAV_LINKS } from '../lib/constants'

export function Footer() {
  return (
    <footer className="bg-forest-deep">
      <div className="mx-auto flex max-w-[1440px] flex-col items-center gap-8 px-6 pt-12 pb-8 md:flex-row md:items-center md:justify-between md:gap-8 md:px-[102px] md:pt-10 md:pb-7">
        <Logo tone="light" />

        <nav className="flex w-full max-w-[320px] flex-col items-center gap-3 md:max-w-none md:w-auto md:flex-row md:flex-wrap md:items-center md:justify-end md:gap-x-6 md:gap-y-3">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-link text-[13px] font-medium tracking-[0.01em] text-cream-soft/80 transition-colors duration-300 hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>

      <div className="mx-auto max-w-[1440px] px-6 md:px-[102px]">
        <div className="h-px w-full bg-white/20" aria-hidden />
        <p className="py-5 text-center text-[10px] font-light tracking-[0.12em] text-cream-soft/45 md:py-4">
          Psicólogo | {CRP}
        </p>
      </div>
    </footer>
  )
}
