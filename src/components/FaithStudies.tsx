export default function FaithStudies() {
  const statements = [
    <>I am a Sunni Salafi Muslim and a student of knowledge upon the way of Ahlus Sunnah wal-Jama&rsquo;ah.</>,
    <>Rather than restricting myself to a single madhhab, I benefit from the knowledge of all four great Imams.</>,
    <>
      My teacher and imam is a student of the student of Imam and Shaykh Abdur-Rahman as-Sa&rsquo;di,
      author of the renowned and accessible tafsir <em>Taysir al-Karim ar-Rahman</em>.
    </>,
  ]

  return (
    <section id="faith-studies" className="section parchment">
      <div className="container section-stack">
        <h2 className="section-heading">Faith & studies</h2>
        <div className="faith-list">
          {statements.map((statement, index) => (
            <p key={index} className="faith-statement">
              {statement}
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}