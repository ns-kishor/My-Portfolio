'use client'

import { ArrowDown, ArrowUpRight, Download, Sparkle } from './icons'
import { Reveal } from './Reveal'

export function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[100svh] flex items-center pt-24 pb-16 md:pt-28 md:pb-24"
    >
      <div className="mx-auto max-w-[1400px] w-full px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          {/* Left — typography block */}
          <div className="lg:col-span-7 relative">
            {/* Eyebrow */}
            <Reveal>
              <div className="flex items-center gap-3 mb-8 md:mb-10">
                <span className="h-px w-10 bg-white/30" />
                <span className="text-[10px] md:text-[11px] tracking-label uppercase text-white/55">
                  Digital Experiences That Inspire
                </span>
              </div>
            </Reveal>

            {/* Headline */}
            <Reveal delay={80}>
              <h1 className="font-serif text-white tracking-display leading-[0.95]">
                <span className="block text-[clamp(2.5rem,8vw,7rem)] font-light italic">
                  UI/UX Designer
                </span>
                <span className="block text-[clamp(2.1rem,6.8vw,6rem)] font-semibold text-white/90">
                  &amp; Frontend Dev<span className="text-white/30">.</span>
                </span>
              </h1>
            </Reveal>

            {/* Sub + CTAs */}
            <Reveal delay={180}>
              <div className="mt-8 md:mt-10 max-w-xl">
                <p className="text-white/70 text-[15px] md:text-base leading-relaxed">
                  I&apos;m <span className="text-white font-medium">Kishor Biswas</span> — a multidisciplinary Product Designer &amp; Frontend Developer crafting clean, modern interfaces, design systems, and responsive web experiences using <span className="text-white/90">React, Next.js, and Tailwind CSS</span>.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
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

            {/* Floating sparkle accent */}
            <Sparkle
              size={22}
              className="absolute -left-4 top-24 text-white/60 animate-twinkle hidden lg:block"
            />
          </div>

          {/* Right — meta panel */}
          <div className="lg:col-span-5 lg:pl-8 mt-6 lg:mt-0">
            <Reveal delay={260}>
              <div className="relative">
                {/* Decorative arc */}
                <svg
                  aria-hidden
                  viewBox="0 0 400 400"
                  className="hidden sm:block absolute -top-12 -right-8 w-[320px] sm:w-[400px] h-[320px] sm:h-[400px] text-white/[0.08] animate-slow-spin pointer-events-none"
                >
                  <circle
                    cx="200"
                    cy="200"
                    r="180"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="0.5"
                    strokeDasharray="2 6"
                  />
                  <circle
                    cx="200"
                    cy="200"
                    r="140"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="0.5"
                  />
                  <circle
                    cx="200"
                    cy="200"
                    r="100"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="0.5"
                    strokeDasharray="1 8"
                  />
                </svg>

                {/* Availability badge */}
                <div className="relative flex flex-col items-start lg:items-end text-left lg:text-right p-6 sm:p-0 rounded-2xl sm:rounded-none bg-white/[0.02] sm:bg-transparent border sm:border-0 border-white/[0.06]">
                  <div className="text-[10px] tracking-label uppercase text-white/40">
                    Currently Available
                  </div>
                  <div className="font-serif text-4xl sm:text-5xl md:text-6xl font-medium tracking-display mt-2 leading-none text-white">
                    Freelance
                  </div>
                  <div className="text-[11px] tracking-label-sm uppercase text-white/50 mt-2.5">
                    Open for Design &amp; Frontend Roles · 2026
                  </div>

                  <div className="mt-8 sm:mt-10 w-full max-w-sm border-t border-white/10 pt-5 flex items-start justify-between lg:justify-end gap-3">
                    <div className="text-left lg:text-right">
                      <div className="text-[10px] tracking-label uppercase text-white/40 mb-1">
                        Now Booking
                      </div>
                      <div className="text-sm text-white/85 leading-snug">
                        UI/UX &amp; Full Frontend<br />Web Commissions
                      </div>
                    </div>
                    <span className="relative flex h-2.5 w-2.5 mt-1.5 shrink-0">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400/70" />
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Bottom scroll cue */}
        <div className="mt-16 md:mt-24 flex items-center justify-between">
          <div className="hidden md:flex items-center gap-3 text-white/40 text-[10px] tracking-label uppercase">
            <span>(Scroll to explore)</span>
          </div>
          <a
            href="#work"
            className="group inline-flex items-center gap-2 text-white/50 hover:text-white text-[10px] tracking-label uppercase transition-colors"
          >
            <span>Reel — 360 frames</span>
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
