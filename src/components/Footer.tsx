import { Logo } from './Logo'
import { CRP, NAV_LINKS } from '../lib/constants'

export function Footer() {
  return (
    <footer className="bg-forest-deep">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-8 px-6 pt-10 pb-7 md:flex-row md:items-center md:justify-between md:gap-8 md:px-[102px]">
        <Logo tone="light" />

        <nav className="flex flex-wrap items-center gap-x-6 gap-y-3">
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
        <p className="py-4 text-center text-[10px] font-light tracking-[0.12em] text-cream-soft/45">
          Psicólogo | {CRP}
        </p>
      </div>
    </footer>
  )
}
