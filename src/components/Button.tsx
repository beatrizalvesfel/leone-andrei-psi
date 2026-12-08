import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

type ButtonVariant = 'light' | 'dark' | 'ghost' | 'link'

type ButtonProps = {
  children: ReactNode
  href?: string
  variant?: ButtonVariant
  className?: string
  onClick?: () => void
  external?: boolean
}

const styles: Record<ButtonVariant, string> = {
  light:
    'bg-cream border border-cream/80 text-forest rounded-full px-7 py-[15px] text-[13px] font-medium tracking-[0.02em] shadow-[0_8px_30px_rgba(241,235,222,0.18)] hover:bg-cream-soft hover:shadow-[0_12px_36px_rgba(241,235,222,0.28)]',
  dark: 'bg-forest border border-forest text-cream rounded-full px-7 py-[15px] text-[13px] font-medium tracking-[0.02em] shadow-[0_10px_30px_rgba(46,63,49,0.18)] hover:bg-forest-deep hover:shadow-[0_14px_40px_rgba(46,63,49,0.28)]',
  ghost:
    'bg-transparent text-cream rounded-full px-5 py-[15px] text-[13px] font-medium tracking-[0.02em] underline underline-offset-[6px] decoration-cream/50 hover:decoration-cream',
  link: 'bg-transparent text-forest border-b border-forest/40 pb-1 text-[13px] font-medium tracking-[0.02em] inline-flex items-center gap-1.5 hover:border-forest',
}

export function Button({
  children,
  href,
  variant = 'light',
  className = '',
  onClick,
  external,
}: ButtonProps) {
  const classes = `inline-flex items-center justify-center gap-1.5 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${styles[variant]} ${className}`

  if (href) {
    return (
      <motion.a
        href={href}
        className={classes}
        whileHover={{ y: -2 }}
        whileTap={{ y: 0 }}
        transition={{ type: 'spring', stiffness: 420, damping: 28 }}
        {...(external
          ? { target: '_blank', rel: 'noopener noreferrer' }
          : {})}
      >
        {children}
      </motion.a>
    )
  }

  return (
    <motion.button
      type="button"
      onClick={onClick}
      className={classes}
      whileHover={{ y: -2 }}
      whileTap={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 420, damping: 28 }}
    >
      {children}
    </motion.button>
  )
}
