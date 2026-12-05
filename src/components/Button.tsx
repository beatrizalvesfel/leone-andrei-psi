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
    'bg-cream border border-cream text-forest rounded-full px-[22px] py-4 text-sm font-medium',
  dark: 'bg-forest border border-forest text-cream rounded-full px-[22px] py-4 text-sm font-medium',
  ghost:
    'bg-transparent text-cream rounded-full px-[22px] py-4 text-sm font-medium underline underline-offset-4 decoration-from-font',
  link: 'bg-transparent text-forest border-b border-forest pb-1 text-sm font-light inline-flex items-center gap-1',
}

export function Button({
  children,
  href,
  variant = 'light',
  className = '',
  onClick,
  external,
}: ButtonProps) {
  const classes = `inline-flex items-center justify-center gap-1 transition-colors duration-300 ${styles[variant]} ${className}`

  if (href) {
    return (
      <motion.a
        href={href}
        className={classes}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
        transition={{ type: 'spring', stiffness: 400, damping: 25 }}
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
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
    >
      {children}
    </motion.button>
  )
}
