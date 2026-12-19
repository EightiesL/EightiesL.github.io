import { useRef, useState } from 'react'
import type { KeyboardEvent, ReactNode } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import type { Transition } from 'motion/react'

type Feature = {
  id: string
  label: string
  text: string
  preview: ReactNode
}

function MockWindow({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mock" aria-hidden="true">
      <div className="mock-bar">
        <span className="mock-dot" />
        <span className="mock-dot" />
        <span className="mock-dot" />
        <span className="mock-title">discord-automator — {title}</span>
      </div>
      <div className="mock-body">{children}</div>
    </div>
  )
}

function QuestsPreview() {
  return (
    <MockWindow title="quests">
      <div className="mock-row">
        <span className="mock-row-label">Daily Quests</span>
        <span className="pill pill-solid">Running</span>
      </div>
      <div className="mock-row">
        <span className="mock-row-label">Game Simulator</span>
        <span className="pill">Zero-download</span>
      </div>
      <div className="mock-row">
        <span className="mock-row-label">Video Automation</span>
        <span className="pill">Queued</span>
      </div>
      <div className="mock-row">
        <span className="mock-row-label">Stream Automation</span>
        <span className="pill">Queued</span>
      </div>
      <p className="mock-note">Quests complete without installing or launching the game.</p>
    </MockWindow>
  )
}

function TyperPreview() {
  return (
    <MockWindow title="auto-typer">
      <div className="mock-input">
        <span>gg — quest complete</span>
        <span className="caret" />
      </div>
      <div className="mock-controls">
        <span className="pill">every 60 min</span>
        <span className="mock-btn mock-btn-solid">Send</span>
      </div>
      <div className="mock-row">
        <span className="mock-row-label">#announcements</span>
        <span className="pill">09:00</span>
      </div>
      <div className="mock-row">
        <span className="mock-row-label">#daily-chat</span>
        <span className="pill">12:30</span>
      </div>
      <div className="mock-row">
        <span className="mock-row-label">#quests</span>
        <span className="pill">18:00</span>
      </div>
    </MockWindow>
  )
}

function VcPreview() {
  return (
    <MockWindow title="auto-vc">
      <div className="mock-row">
        <span className="mock-row-label">General</span>
        <span className="mock-btn">Join</span>
      </div>
      <div className="mock-row">
        <span className="mock-row-label">Focus Room</span>
        <span className="mock-btn">Join</span>
      </div>
      <div className="mock-row">
        <span className="mock-row-label">Lounge</span>
        <span className="mock-btn">Join</span>
      </div>
      <div className="mock-toggle-row">
        <span>AFK Mode — auto-leave when idle</span>
        <span className="mock-switch" />
      </div>
    </MockWindow>
  )
}

function AccountsPreview() {
  return (
    <MockWindow title="accounts">
      <div className="mock-row">
        <span className="mock-row-label">account_01</span>
        <span className="mock-controls">
          <span className="status-dot" />
          <span className="pill">Connected</span>
        </span>
      </div>
      <div className="mock-row">
        <span className="mock-row-label">account_02</span>
        <span className="mock-controls">
          <span className="status-dot status-dot-dim" />
          <span className="pill">Ready</span>
        </span>
      </div>
      <div className="mock-controls">
        <span className="mock-btn">Switch</span>
        <span className="mock-btn mock-btn-solid">CDP Login</span>
      </div>
      <div className="mock-row mock-dashed">+ Add account</div>
    </MockWindow>
  )
}

const FEATURES: Feature[] = [
  {
    id: 'quests',
    label: 'Quests & Game Simulator',
    text: 'Complete Discord quests automatically — including zero-download Game Simulator, video, and stream automation.',
    preview: <QuestsPreview />,
  },
  {
    id: 'auto-typer',
    label: 'Auto Typer',
    text: 'Send automated messages on a schedule with the built-in Auto Typer.',
    preview: <TyperPreview />,
  },
  {
    id: 'auto-vc',
    label: 'Auto VC / AFK',
    text: 'Join voice channels and stay AFK automatically with Auto VC.',
    preview: <VcPreview />,
  },
  {
    id: 'accounts',
    label: 'Multi-Account & CDP Login',
    text: 'Manage multiple accounts and sign in through CDP — all from one dashboard.',
    preview: <AccountsPreview />,
  },
]

/**
 * Interactive module switcher for Discord Automator: accessible ARIA tabs
 * with spring-physics panel transitions between monochrome UI previews.
 */
export default function FeatureSwitcher() {
  const [active, setActive] = useState(0)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const reduceMotion = useReducedMotion()

  const panelTransition: Transition = reduceMotion
    ? { duration: 0.2 }
    : { type: 'spring', stiffness: 260, damping: 28, mass: 0.7 }

  function onTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index
    if (event.key === 'ArrowRight') next = (index + 1) % FEATURES.length
    else if (event.key === 'ArrowLeft') next = (index - 1 + FEATURES.length) % FEATURES.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = FEATURES.length - 1
    else return
    event.preventDefault()
    setActive(next)
    tabRefs.current[next]?.focus()
  }

  const feature = FEATURES[active]

  return (
    <div className="switcher">
      <div className="tablist" role="tablist" aria-label="Discord Automator modules">
        {FEATURES.map((item, index) => (
          <button
            key={item.id}
            ref={(el) => {
              tabRefs.current[index] = el
            }}
            type="button"
            role="tab"
            id={`tab-${item.id}`}
            aria-selected={index === active}
            aria-controls={`panel-${item.id}`}
            tabIndex={index === active ? 0 : -1}
            className="tab"
            onClick={() => setActive(index)}
            onKeyDown={(event) => onTabKeyDown(event, index)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={feature.id}
          role="tabpanel"
          id={`panel-${feature.id}`}
          aria-labelledby={`tab-${feature.id}`}
          className="panel"
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -20 }}
          transition={panelTransition}
        >
          <div>
            <h3 className="panel-title">{feature.label}</h3>
            <p className="panel-text">{feature.text}</p>
          </div>
          {feature.preview}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}