import { ThemeProvider } from './context/ThemeContext'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Process from './components/Process'
import About from './components/About'
import Industries from './components/Industries'
import Stats from './components/Stats'
import Testimonials from './components/Testimonials'
import CTA from './components/CTA'
import ContactForms from './components/ContactForms'
import Footer from './components/Footer'
import FloatingWhatsApp from './components/FloatingWhatsApp'

export default function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-paper font-sans text-paper-text dark:bg-ink dark:text-ink-text">
        <Navbar />
        <main>
          <Hero />
          <Services />
          <Process />
          <About />
          <Industries />
          <Stats />
          <Testimonials />
          <CTA />
          <ContactForms />
        </main>
        <Footer />
        <FloatingWhatsApp />
      </div>
    </ThemeProvider>
  )
}
