import ScrollProgress from './components/ScrollProgress'
import Hero from './components/Hero'
import About from './components/About'
import FaithStudies from './components/FaithStudies'
import HowIWork from './components/HowIWork'
import FeaturedProject from './components/FeaturedProject'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <ScrollProgress />
      <Hero />
      <main id="main">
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