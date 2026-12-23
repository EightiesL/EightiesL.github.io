import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import type { Transition } from 'motion/react'
import ScrollProgress from './ScrollProgress'

const AVATAR_SRC = `${import.meta.env.BASE_URL}pfp.jpg`

const spring: Transition = { type: 'spring', stiffness: 110, damping: 18, mass: 0.9 }
const fade: Transition = { duration: 0.5, ease: 'easeOut' }

/**
 * Full-viewport hero: avatar, name, one-line bio, and an animated
 * "scroll" cue. One orchestrated entrance sequence on load.
 */
export default function Hero() {
  const [avatarFailed, setAvatarFailed] = useState(false)
  const reduceMotion = useReducedMotion()

  const t = reduceMotion ? fade : spring
  const initial = reduceMotion ? { opacity: 0 } : { opacity: 0, y: 36 }

  return (
    <>
      <ScrollProgress />
      <header className="hero" id="top">
        <div className="hero-inner">
          <motion.div
            className="hero-avatar"
            initial={initial}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...t, delay: 0.05 }}
          >
            {avatarFailed ? (
              <span className="hero-avatar-fallback" role="img" aria-label="EightiesL avatar placeholder">
                8L
              </span>
            ) : (
              <img
                src={AVATAR_SRC}
                alt="Portrait of EightiesL"
                width={176}
                height={176}
                fetchPriority="high"
                onError={() => setAvatarFailed(true)}
              />
            )}
          </motion.div>

          <motion.p
            className="hero-kicker"
            initial={initial}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...t, delay: 0.15 }}
          >
            // ai-native product builder
          </motion.p>

          <motion.h1
            className="hero-name"
            initial={initial}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...t, delay: 0.25 }}
          >
            EightiesL
          </motion.h1>

          <motion.p
            className="hero-bio"
            initial={initial}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...t, delay: 0.35 }}
          >
            I&apos;m a 14-year-old high school student who builds software by directing AI like a
            product team — working toward Healthcare Product Management.
          </motion.p>
        </div>

        <motion.a
          href="#who-i-am"
          className="hero-scroll"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ ...fade, delay: 0.7 }}
        >
          <span>Scroll</span>
          <span className="hero-scroll-line" aria-hidden="true">
            <span className="hero-scroll-dot" />
          </span>
        </motion.a>
      </header>
    </>
  )
}