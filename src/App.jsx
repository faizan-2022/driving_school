import Navbar from './components/Navbar.jsx'
import About from './sections/About.jsx'
import Contact from './sections/Contact.jsx'
import CtaBanner from './sections/CtaBanner.jsx'
import Faq from './sections/Faq.jsx'
import Footer from './sections/Footer.jsx'
import Hero from './sections/Hero.jsx'
import Prices from './sections/Prices.jsx'
import Services from './sections/Services.jsx'
import TrustStrip from './sections/TrustStrip.jsx'

export default function App() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-accent focus:p-3 focus:text-ink">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <TrustStrip />
        <Services />
        <Prices />
        <CtaBanner />
        <About />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  )
}