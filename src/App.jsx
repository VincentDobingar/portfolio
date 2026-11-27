import { useLanguage } from './i18n/LanguageContext.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Experience from './components/Experience.jsx'
import Projects from './components/Projects.jsx'
import Education from './components/Education.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  const { isDataAnalyst, view } = useLanguage()
  const projectsFirst = isDataAnalyst || view === 'software-lead'
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        {projectsFirst && <Projects />}
        <About />
        <Skills />
        <Experience />
        {!projectsFirst && <Projects />}
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
