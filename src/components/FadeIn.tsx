import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

type FadeInProps = {
  children: ReactNode
  className?: string
  delay?: number
  direction?: 'up' | 'left' | 'right' | 'none'
}

export function FadeIn({
  children,
  className,
  delay = 0,
  direction = 'up',
}: FadeInProps) {
  const offset =
    direction === 'up'
      ? { y: 36, x: 0 }
      : direction === 'left'
        ? { x: -40, y: 0 }
        : direction === 'right'
          ? { x: 40, y: 0 }
          : { x: 0, y: 0 }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, filter: 'blur(6px)', ...offset }}
      whileInView={{ opacity: 1, filter: 'blur(0px)', x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.9,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  )
}
