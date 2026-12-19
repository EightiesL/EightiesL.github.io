import Section from './Section'
import Reveal from './Reveal'

const facts = [
  { key: 'age', value: '14' },
  { key: 'status', value: 'High school student' },
  { key: 'goal', value: 'Healthcare Product Management' },
  { key: 'method', value: 'AI-directed building' },
]

export default function About() {
  return (
    <Section id="who-i-am" title="Who I am">
      <div className="prose">
        <Reveal delay={0.05}>
          <p>
            I&apos;m EightiesL — a 14-year-old high school student who ships real software by
            directing AI like a product team.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <p>
            My long-term goal is <strong>Healthcare Product Management</strong>: owning the
            product and management side of healthcare technology rather than clinical practice —
            a future-proof path in an AI-driven world.
          </p>
        </Reveal>
      </div>

      <Reveal delay={0.15}>
        <dl className="fact-grid">
          {facts.map((fact) => (
            <div key={fact.key} className="fact-cell">
              <dt>{fact.key}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </Section>
  )
}