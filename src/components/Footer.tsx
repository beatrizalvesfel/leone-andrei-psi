import { Logo } from './Logo'
import { CRP, NAV_LINKS } from '../lib/constants'

export function Footer() {
  return (
    <footer className="bg-forest">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-8 px-6 pt-8 pb-6 md:flex-row md:items-center md:justify-between md:gap-8 md:px-[102px] md:pt-8 md:pb-6">
        <Logo />

        <nav className="flex flex-wrap items-center gap-x-[22px] gap-y-4">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-white transition-opacity duration-300 hover:opacity-70"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>

      <div className="mx-auto max-w-[1440px] px-6 md:px-[102px]">
        <div className="h-px w-full bg-white/30" aria-hidden />
        <p className="py-4 text-center text-[10px] font-light tracking-[0.08em] text-cream-soft/55">
          Psicólogo | {CRP}
        </p>
      </div>
    </footer>
  )
}
