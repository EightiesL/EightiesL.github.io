import type { ReactNode } from 'react'
import Section from './Section'
import Reveal from './Reveal'

const statements: ReactNode[] = [
  <>I am a Sunni Salafi Muslim and a student of knowledge upon the way of Ahlus Sunnah wal-Jama&rsquo;ah.</>,
  <>Rather than restricting myself to a single madhhab, I benefit from the knowledge of all four great Imams.</>,
  <>
    My teacher and imam is a student of the student of Imam and Shaykh Abdur-Rahman as-Sa&rsquo;di,
    author of the renowned and accessible tafsir <em>Taysir al-Karim ar-Rahman</em>.
  </>,
]

export default function FaithStudies() {
  return (
    <Section id="faith-studies" title="Faith & studies">
      <div className="faith-list">
        {statements.map((statement, index) => (
          <Reveal key={index} delay={0.05 + index * 0.07}>
            <p className="faith-statement">{statement}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}