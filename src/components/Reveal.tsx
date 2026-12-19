import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import type { Transition } from 'motion/react'

type RevealProps = {
  children: ReactNode
  className?: string
  /** Stagger offset in seconds. */
  delay?: number
  /** Initial upward offset in pixels. */
  distance?: number
}

/**
 * Scroll-triggered upward slide-and-fade with spring damping.
 * Falls back to a plain fade (no spatial movement) when the user
 * prefers reduced motion.
 */
export default function Reveal({ children, className, delay = 0, distance = 44 }: RevealProps) {
  const reduceMotion = useReducedMotion()

  const transition: Transition = reduceMotion
    ? { duration: 0.4, ease: 'easeOut', delay }
    : { type: 'spring', stiffness: 120, damping: 20, mass: 0.9, delay }

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-72px' }}
      transition={transition}
    >
      {children}
    </motion.div>
  )
}