const steps = [
  {
    n: '1',
    title: 'Define the vision',
    body: 'I set the product direction, the constraints, and what done looks like.',
  },
  {
    n: '2',
    title: 'Give the AI room',
    body: 'It reasons, architects, and writes the code while I steer the outcome.',
  },
  {
    n: '3',
    title: 'Iterate together',
    body: 'We refine through ideation, iterative improvements, and bug testing until it is right.',
  },
]

export default function HowIWork() {
  return (
    <section id="how-i-work" className="section dark">
      <div className="container section-stack">
        <h2 className="section-heading">How I work</h2>
        <p className="section-lead">
          My primary workflow is directing AI for coding and agentic tasks. I act like a Product
          Manager:
        </p>

        <div className="steps-list">
          {steps.map((step) => (
            <div key={step.n} className="step">
              <span className="step-n" aria-hidden="true">
                {step.n}
              </span>
              <div>
                <h3 className="step-title">{step.title}</h3>
                <p className="step-body">{step.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}