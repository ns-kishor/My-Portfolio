import { ScrollFrameCanvas } from '@/components/portfolio/ScrollFrameCanvas'
import { Header } from '@/components/portfolio/Header'
import { Hero } from '@/components/portfolio/Hero'
import { Marquee } from '@/components/portfolio/Marquee'
import { Stats } from '@/components/portfolio/Stats'
import { Work } from '@/components/portfolio/Work'
import { Capabilities } from '@/components/portfolio/Capabilities'
import { Process } from '@/components/portfolio/Process'
import { Achievements } from '@/components/portfolio/Achievements'
import { CTA } from '@/components/portfolio/CTA'
import { Footer } from '@/components/portfolio/Footer'
import { PortfolioShell } from '@/components/portfolio/PortfolioShell'

export default function Home() {
  return (
    <PortfolioShell>
      {/* Fixed full-viewport canvas playing the 360-frame reel.
          Sits at z-index 0 with a darkening overlay so the foreground
          editorial content remains readable. */}
      <ScrollFrameCanvas />

      {/* Foreground content. z-index 10 ensures it sits above the
          canvas + its overlay. */}
      <div className="relative z-10">
        <Header />
        <main>
          <Hero />
          <Marquee />
          <Stats />
          <Work />
          <Capabilities />
          <Process />
          <Achievements />
          <CTA />
        </main>
        <Footer />
      </div>
    </PortfolioShell>
  )
}
