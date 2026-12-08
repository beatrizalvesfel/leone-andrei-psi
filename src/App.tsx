import { useCallback, useEffect, useState } from 'react'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Topics } from './components/Topics'
import { HowItWorks } from './components/HowItWorks'
import { Instagram } from './components/Instagram'
import { FAQ } from './components/FAQ'
import { Footer } from './components/Footer'
import { WhatsAppFloat } from './components/WhatsAppFloat'
import { PageIntro } from './components/PageIntro'
import { lockScroll, unlockScroll } from './lib/scroll-lock'

export default function App() {
  const [ready, setReady] = useState(false)
  const [unlocked, setUnlocked] = useState(false)

  const handleReady = useCallback(() => {
    setReady(true)
    unlockScroll()
  }, [])

  const handleIntroComplete = useCallback(() => {
    setUnlocked(true)
  }, [])

  useEffect(() => {
    lockScroll()
    return () => unlockScroll()
  }, [])

  return (
    <div className="site-grain min-h-screen bg-cream">
      <PageIntro onReady={handleReady} onComplete={handleIntroComplete} />

      <Header ready={ready} />
      <main>
        <Hero ready={ready} />
        <About />
        <Topics />
        <HowItWorks />
        <Instagram />
        <FAQ />
      </main>
      <Footer />
      {unlocked && <WhatsAppFloat />}
    </div>
  )
}
