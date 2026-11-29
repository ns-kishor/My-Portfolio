'use client'

import { ArrowDown, ArrowUpRight, Sparkle } from './icons'
import { Reveal } from './Reveal'

export function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[100svh] flex items-center pt-24 pb-16 md:pt-28 md:pb-24 overflow-hidden"
    >
      {/* Ambient background orbital decoration */}
      <div className="absolute right-[-10%] lg:right-[0%] top-1/2 -translate-y-1/2 w-[380px] sm:w-[520px] md:w-[600px] h-[380px] sm:h-[520px] md:h-[600px] pointer-events-none hidden sm:block">
        <svg
          aria-hidden
          viewBox="0 0 400 400"
          className="w-full h-full text-white/[0.05] animate-slow-spin"
        >
          <circle
            cx="200"
            cy="200"
            r="185"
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
            r="95"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.5"
            strokeDasharray="1 8"
          />
        </svg>
      </div>

      <div className="mx-auto max-w-[1400px] w-full px-4 sm:px-6 md:px-10 relative z-10">
        <div className="max-w-4xl relative">
          {/* Eyebrow */}
          <Reveal>
            <div className="flex items-center gap-3 mb-8 md:mb-10">
              <span className="h-px w-10 bg-white/30" />
              <span className="text-[10px] md:text-[11px] tracking-label uppercase text-white/70">
                NS Kishor (কিশোর বিশ্বাস) · Official Portfolio
              </span>
            </div>
          </Reveal>

          {/* Headline */}
          <Reveal delay={80}>
            <h1 className="font-serif text-white tracking-display leading-[0.95]">
              <span className="sr-only">NS Kishor (Kishor Biswas) — </span>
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
            <div className="mt-8 md:mt-10 max-w-2xl">
              <p className="text-white/75 text-[15px] md:text-base leading-relaxed">
                I&apos;m <span className="text-white font-medium">Kishor Biswas</span> (known professionally as <span className="text-white font-medium">NS Kishor</span> / <span className="text-white font-medium">কিশোর বিশ্বাস</span>) — a UI/UX Designer, Frontend Developer, and CDO &amp; Co-Founder of Etarnity Global Innovation based in Khulna, Bangladesh. I craft clean design systems, modern user interfaces, and high-performance web experiences using <span className="text-white/90">Figma, React, Next.js, and Tailwind CSS</span>.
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
                <a
                  href="/about"
                  className="inline-flex items-center gap-2 text-white/60 hover:text-white text-[11px] font-medium tracking-label-sm uppercase pl-4 pr-4 py-3.5 rounded-full hover:bg-white/[0.04] transition-all duration-300"
                >
                  About Biography →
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
