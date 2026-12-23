import { useState } from 'react'
import Scroll3D from './components/canvas'
import Hero from './components/Hero'
import About from './components/About'
import FaithStudies from './components/FaithStudies'
import HowIWork from './components/HowIWork'
import FeaturedProject from './components/FeaturedProject'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      {/* Fixed 3D canvas behind all content — scrolls stay on screen while HTML moves over it */}
      <Scroll3D />

      {/* Apple global-nav */}
      <nav className="global-nav" aria-label="Global navigation">
        <div className="global-nav-inner">
          <a href="#top" className="nav-wordmark">
            EightiesL
          </a>
          <div className="nav-links">
            <a href="#who-i-am" className="nav-link">Who I am</a>
            <a href="#faith-studies" className="nav-link">Faith & studies</a>
            <a href="#how-i-work" className="nav-link">How I work</a>
            <a href="#featured-project" className="nav-link">Discord Automator</a>
            <a href="#contact" className="nav-link">Contact</a>
          </div>
          <div className="nav-actions">
            <button
              aria-label="Search"
              className="btn btn-dark-utility"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <svg
                className="nav-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21 -4.3-4.3" />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      <Hero />
      <main>
        <About />
        <FaithStudies />
        <HowIWork />
        <FeaturedProject />
        <Contact />
      </main>
      <Footer />
    </>
  )
}