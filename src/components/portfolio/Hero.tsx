'use client'

import { ArrowDown, ArrowUpRight, Download, Sparkle } from './icons'
import { Reveal } from './Reveal'

export function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[92svh] md:min-h-[100svh] flex flex-col justify-center pt-28 pb-16 md:pt-36 md:pb-24"
    >
      <div className="mx-auto max-w-[1400px] w-full px-6 md:px-10">
        {/* Top Eyebrow Badge */}
        <Reveal>
          <div className="flex items-center justify-center gap-3 mb-8 md:mb-12">
            <span className="h-px w-8 sm:w-12 bg-white/20" />
            <span className="text-[10px] sm:text-[11px] tracking-label uppercase text-white/60 bg-white/[0.03] px-3.5 py-1.5 rounded-full border border-white/[0.08]">
              Digital Experiences That Inspire
            </span>
            <span className="h-px w-8 sm:w-12 bg-white/20" />
          </div>
        </Reveal>

        {/* Big Editorial Headline */}
        <Reveal delay={80}>
          <div className="w-full">
            {/* Row 1: UI/UX Designer aligned left */}
            <div className="flex justify-start">
              <h1 className="font-serif text-[clamp(2.5rem,7.8vw,7.5rem)] font-light italic tracking-display text-white leading-[0.95]">
                UI/UX Designer
              </h1>
            </div>

            {/* Row 2: & Frontend Dev. shifted to the right side */}
            <div className="flex justify-end mt-2 sm:mt-4 md:mt-6">
              <h1 className="font-serif text-[clamp(2.1rem,6.8vw,6.5rem)] font-semibold tracking-display text-white/90 leading-[0.95]">
                &amp; Frontend Dev<span className="text-white/30">.</span>
              </h1>
            </div>
          </div>
        </Reveal>

        {/* Horizontally Centered Subtitle & CTAs */}
        <Reveal delay={180}>
          <div className="mt-12 sm:mt-16 md:mt-20 max-w-2xl mx-auto text-center flex flex-col items-center">
            <p className="text-white/70 text-[15px] sm:text-base md:text-[17px] leading-relaxed">
              I&apos;m <span className="text-white font-medium">Kishor Biswas</span> — a multidisciplinary Product Designer &amp; Frontend Developer crafting clean, modern interfaces, design systems, and responsive web experiences using <span className="text-white/95 font-medium">React, Next.js, and Tailwind CSS</span>.
            </p>

            <div className="mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              <a
                href="#work"
                className="inline-flex items-center gap-2 bg-white text-black text-[11px] font-semibold tracking-label-sm uppercase pl-6 pr-5 py-3.5 rounded-full hover:bg-white/90 hover:gap-3 transition-all duration-300 shadow-[0_0_25px_rgba(255,255,255,0.15)]"
              >
                View My Work
                <ArrowUpRight size={14} />
              </a>
              <a
                href="#achievements"
                className="inline-flex items-center gap-2 text-white/80 hover:text-white text-[11px] font-medium tracking-label-sm uppercase pl-5 pr-5 py-3.5 rounded-full border border-white/15 hover:border-white/40 hover:bg-white/[0.04] transition-all duration-300"
              >
                Certifications &amp; Awards
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </Reveal>

        {/* Bottom scroll cue */}
        <div className="mt-16 sm:mt-20 md:mt-24 pt-8 border-t border-white/[0.05] flex items-center justify-between">
          <div className="hidden sm:flex items-center gap-3 text-white/40 text-[10px] tracking-label uppercase">
            <span>(Scroll to explore)</span>
          </div>
          <a
            href="#work"
            className="group mx-auto sm:mx-0 inline-flex items-center gap-2 text-white/50 hover:text-white text-[10px] tracking-label uppercase transition-colors"
          >
            <span>Selected Projects</span>
            <ArrowDown
              size={14}
              className="group-hover:translate-y-1 transition-transform duration-300"
            />
          </a>
        </div>
      </div>
    </section>
  )
}
