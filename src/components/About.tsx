const facts = [
  { key: 'age', value: '14' },
  { key: 'status', value: 'High school' },
  { key: 'goal', value: 'Healthcare PM' },
  { key: 'method', value: 'AI-directed' },
]

export default function About() {
  return (
    <section id="who-i-am" className="section dark">
      <div className="container section-stack">
        <h2 className="section-heading">Who I am</h2>
        <p className="section-lead">
          I&apos;m EightiesL — a 14-year-old high school student who ships real software by
          directing AI like a product team.
        </p>

        <dl className="fact-grid">
          {facts.map((fact) => (
            <div key={fact.key} className="fact-cell">
              <dt>{fact.key}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>

        <p className="section-lead" style={{ marginTop: 'var(--spacing-xl)' }}>
          My long-term goal is <strong>Healthcare Product Management</strong> — owning the
          product and management side of healthcare technology rather than clinical practice,
          a future-proof path in an AI-driven world.
        </p>
      </div>
    </section>
  )
}