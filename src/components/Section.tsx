import type { ReactNode } from 'react'
import Reveal from './Reveal'

type SectionProps = {
  id: string
  title: string
  children: ReactNode
}

/**
 * Editorial section shell: a sticky monospace rail key on the left (desktop)
 * and the titled content column on the right.
 */
export default function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id} className="section" aria-labelledby={`${id}-title`}>
      <div className="container section-grid">
        <Reveal className="section-rail">
          <div className="rail-sticky">
            <span className="section-key" aria-hidden="true">
              {id}
            </span>
            <span className="section-rule" aria-hidden="true" />
          </div>
        </Reveal>
        <div className="section-body">
          <Reveal>
            <h2 id={`${id}-title`} className="section-title">
              {title}
            </h2>
          </Reveal>
          {children}
        </div>
      </div>
    </section>
  )
}