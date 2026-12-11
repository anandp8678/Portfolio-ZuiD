import Navbar from './components/Navbar.jsx'
import ClickSpark from './components/ClickSpark.jsx'
import Hero from './components/Hero.jsx'
import Passions from './components/Passions.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Experience from './components/Experience.jsx'
import Projects from './components/Projects.jsx'
import Works from './components/Works.jsx'
import Education from './components/Education.jsx'
import Certifications from './components/Certifications.jsx'
import Beyond from './components/Beyond.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <ClickSpark>
      <Navbar />
      <Hero />
      <Passions />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Works />
      <Education />
      <Certifications />
      <Beyond />
      <Contact />
      <Footer />
    </ClickSpark>
  )
}
