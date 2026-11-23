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
  const { isDataAnalyst } = useLanguage()
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        {isDataAnalyst && <Projects />}
        <About />
        <Skills />
        <Experience />
        {!isDataAnalyst && <Projects />}
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
