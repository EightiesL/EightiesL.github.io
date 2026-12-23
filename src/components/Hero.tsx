import { useState } from 'react'

const AVATAR_SRC = `${import.meta.env.BASE_URL}pfp.jpg`

/**
 * Apple product-tile-light hero: full-bleed canvas, centered stack,
 * hero-display headline, lead subcopy, pill CTA.
 */
export default function Hero() {
  const [avatarFailed, setAvatarFailed] = useState(false)

  return (
    <header className="hero section light" id="top">
      <div className="section-stack">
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
            className="hero-avatar"
            onError={() => setAvatarFailed(true)}
          />
        )}

        <p className="hero-kicker">// ai-native product builder</p>

        <h1 className="hero-name">EightiesL</h1>

        <p className="hero-tagline">14 · High school · Healthcare Product Management</p>

        <p className="hero-bio">
          I build software by directing AI like a product team — defining the vision,
          giving the AI space to reason, then collaborating on iteration and testing.
        </p>

        <div className="hero-scroll">
          <a
            href="#who-i-am"
            className="btn btn-primary btn-scroll"
          >
            Scroll <span className="hero-scroll-dot" aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  )
}