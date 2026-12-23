import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react'

/**
 * Top-of-page scroll progress indicator.
 *
 * Where the browser supports native CSS scroll-driven timelines the bar is
 * driven entirely by `animation-timeline: scroll()` on the compositor (see
 * index.css). Older browsers fall back to a spring-smoothed MotionValue.
 */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const reduceMotion = useReducedMotion()
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 30, mass: 0.6 })

  const cssDriven =
    typeof CSS !== 'undefined' && CSS.supports('animation-timeline', 'scroll()')

  if (cssDriven) {
    return <div className="scroll-progress" aria-hidden="true" />
  }

  return (
    <motion.div
      className="scroll-progress"
      style={{ scaleX: reduceMotion ? scrollYProgress : scaleX }}
      aria-hidden="true"
    />
  )
}