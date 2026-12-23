import FeatureSwitcher from './FeatureSwitcher'

const REPO_URL = 'https://github.com/EightiesL/discord-automation'

const stack = ['Tauri 2', 'Rust', 'Vue 3', 'TypeScript', 'Pinia', 'TailwindCSS']

function GitHubMark() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M8 0c4.42 0 8 3.58 8 8 0 3.54-2.29 6.53-5.47 7.59-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" />
    </svg>
  )
}

export default function FeaturedProject() {
  return (
    <section id="featured-project" className="section light">
      <div className="container section-stack">
        <h2 className="section-heading">Discord Automator</h2>
        <p className="section-lead">
          Automate Discord quests, messages, and voice channels with one click.
        </p>

        <p className="section-lead" style={{ marginTop: 'var(--spacing-xl)' }}>
          Complete any Discord quest type — video (watch an ad), playing a game via the
          zero-download Game Simulator, or streaming — send automated messages with Auto Typer,
          join voice channels and AFK with Auto VC, and manage multiple accounts. All in one
          desktop app, while you focus on what matters.
        </p>

        <div className="project-actions" style={{ marginTop: 'var(--spacing-xl)' }}>
          <a
            className="btn btn-primary"
            href={REPO_URL}
            target="_blank"
            rel="noreferrer"
          >
            <GitHubMark />
            View on GitHub
          </a>

          <ul className="chip-row" aria-label="Tech stack" style={{ marginTop: 'var(--spacing-md)' }}>
            {stack.map((tech) => (
              <li key={tech} className="chip">
                {tech}
              </li>
            ))}
          </ul>
        </div>

        <FeatureSwitcher />
      </div>
    </section>
  )
}