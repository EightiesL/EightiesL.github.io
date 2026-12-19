import Section from './Section'
import Reveal from './Reveal'

const steps = [
  {
    n: '01',
    title: 'Define the vision',
    body: 'I set the product direction, the constraints, and what done looks like.',
  },
  {
    n: '02',
    title: 'Give the AI room',
    body: 'It reasons, architects, and writes the code while I steer the outcome.',
  },
  {
    n: '03',
    title: 'Iterate together',
    body: 'We refine through ideation, iterative improvements, and bug testing until it is right.',
  },
]

export default function HowIWork() {
  return (
    <Section id="how-i-work" title="How I work">
      <Reveal delay={0.05}>
        <p className="steps-lead">
          My primary workflow is directing AI for coding and agentic tasks. I act like a Product
          Manager:
        </p>
      </Reveal>

      <div className="steps">
        {steps.map((step, index) => (
          <Reveal key={step.n} delay={0.08 + index * 0.07}>
            <div className="step">
              <span className="step-n" aria-hidden="true">
                {step.n}
              </span>
              <div>
                <h3 className="step-title">{step.title}</h3>
                <p className="step-body">{step.body}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}