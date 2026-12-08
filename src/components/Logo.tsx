type LogoProps = {
  className?: string
  markClassName?: string
  /** light = cream (footer escuro). dark = verde da marca (header claro). */
  tone?: 'light' | 'dark'
}

export function Logo({
  className = '',
  markClassName = '',
  tone = 'dark',
}: LogoProps) {
  const isDark = tone === 'dark'

  return (
    <a href="#topo" className={`flex items-center gap-[7px] ${className}`}>
      <img
        src={isDark ? '/assets/logo-mark-green.svg' : '/assets/logo-mark.svg'}
        alt=""
        width={45}
        height={36}
        className={`h-[36px] w-[45px] shrink-0 ${markClassName}`}
      />
      <div
        className={`relative leading-none ${
          isDark ? 'text-forest' : 'text-cream-soft'
        }`}
      >
        <span className="font-display text-[24px]">Leone Andrei</span>
        <span className="absolute left-[39px] top-[22px] text-[8px] font-thin tracking-[0.96px]">
          PSICANALISTA
        </span>
      </div>
    </a>
  )
}
