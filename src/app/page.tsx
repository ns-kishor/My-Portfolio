import { ScrollFrameCanvas } from '@/components/portfolio/ScrollFrameCanvas'
import { Header } from '@/components/portfolio/Header'
import { Hero } from '@/components/portfolio/Hero'
import { Marquee } from '@/components/portfolio/Marquee'
import { Stats } from '@/components/portfolio/Stats'
import { Work } from '@/components/portfolio/Work'
import { Capabilities } from '@/components/portfolio/Capabilities'
import { EducationTimeline } from '@/components/portfolio/EducationTimeline'
import { Process } from '@/components/portfolio/Process'
import { Achievements } from '@/components/portfolio/Achievements'
import { CTA } from '@/components/portfolio/CTA'
import { Footer } from '@/components/portfolio/Footer'
import { Preloader } from '@/components/portfolio/Preloader'

export default function Home() {
  return (
    <>
      {/* Editorial Preloader with split KISHOR and expanding aperture */}
      <Preloader />

      {/* Fixed full-viewport canvas playing the 360-frame reel */}
      <ScrollFrameCanvas />

      {/* Fixed Header — sits at z-50 above canvas and foreground */}
      <Header />

      {/* Foreground content. z-10 ensures it sits above canvas */}
      <div className="relative z-10">
        <main>
          <Hero />
          <Marquee />
          <Stats />
          <Work />
          <Capabilities />
          <EducationTimeline />
          <Process />
          <Achievements />
          <CTA />
        </main>
        <Footer />
      </div>
    </>
  )
}
