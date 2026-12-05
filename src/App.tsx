import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Topics } from './components/Topics'
import { HowItWorks } from './components/HowItWorks'
import { Instagram } from './components/Instagram'
import { FAQ } from './components/FAQ'
import { Footer } from './components/Footer'
import { WhatsAppFloat } from './components/WhatsAppFloat'

export default function App() {
  return (
    <div className="min-h-screen bg-cream">
      <Header />
      <main>
        <Hero />
        <About />
        <Topics />
        <HowItWorks />
        <Instagram />
        <FAQ />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  )
}
