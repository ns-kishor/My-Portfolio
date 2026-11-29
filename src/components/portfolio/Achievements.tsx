'use client'

import { useState } from 'react'
import { ArrowUpRight, Download, Sparkle } from './icons'
import { Reveal } from './Reveal'
import { AchievementModal } from './AchievementModal'
import { ACHIEVEMENTS, type Achievement } from './achievements-data'

export function Achievements() {
  const [active, setActive] = useState<Achievement | null>(null)

  return (
    <section id="achievements" className="relative py-16 sm:py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 md:px-10">
        {/* Header */}
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-12 md:mb-16">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3 mb-5">
                <span className="text-[10px] tracking-label uppercase text-white/40">
                  04
                </span>
                <span className="h-px w-10 bg-white/20" />
                <span className="text-[10px] tracking-label uppercase text-white/50">
                  Achievements
                </span>
              </div>
              <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium tracking-display text-white leading-[1.05]">
                Awards &amp;
                <br />
                <span className="italic font-light text-white/70">
                  certificates
                </span>
                <span className="text-white/30">.</span>
              </h2>
              <p className="mt-6 max-w-md text-white/55 text-[14px] leading-relaxed">
                Recognitions from juries, organisations, and publications
                I&apos;m proud to have on the shelf. Tap any card to read
                the original certificate.
              </p>
            </div>

            {/* Summary tally */}
            <Reveal delay={120}>
              <div className="flex items-end gap-8 md:gap-10 shrink-0">
                <div>
                  <div className="font-serif text-4xl md:text-5xl font-light tracking-display text-white tabular-nums">
                    {ACHIEVEMENTS.length}
                  </div>
                  <div className="mt-2 text-[10px] tracking-label uppercase text-white/40">
                    Total
                  </div>
                </div>
                <div>
                  <div className="font-serif text-4xl md:text-5xl font-light tracking-display text-white tabular-nums">
                    {new Set(ACHIEVEMENTS.map((a) => a.year)).size}
                  </div>
                  <div className="mt-2 text-[10px] tracking-label uppercase text-white/40">
                    Years
                  </div>
                </div>
                <div>
                  <div className="font-serif text-4xl md:text-5xl font-light tracking-display text-white tabular-nums">
                    {new Set(ACHIEVEMENTS.map((a) => a.issuer)).size}
                  </div>
                  <div className="mt-2 text-[10px] tracking-label uppercase text-white/40">
                    Issuers
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </Reveal>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {ACHIEVEMENTS.map((a, i) => (
            <Reveal key={a.slug} delay={(i % 3) * 80}>
              <AchievementCard achievement={a} onOpen={() => setActive(a)} />
            </Reveal>
          ))}
        </div>
      </div>

      {/* PDF viewer modal */}
      <AchievementModal
        achievement={active}
        onClose={() => setActive(null)}
      />
    </section>
  )
}

function AchievementCard({
  achievement,
  onOpen,
}: {
  achievement: Achievement
  onOpen: () => void
}) {
  return (
    <div className="card-hover group relative h-full rounded-2xl overflow-hidden border border-white/[0.08] bg-black/50 backdrop-blur-md">
      {/* Top: ribbon-style header with issuer + year */}
      <div className="flex items-center justify-between px-5 md:px-6 pt-5 md:pt-6">
        <div className="text-[10px] tracking-label-sm uppercase text-white/50">
          {achievement.issuer}
        </div>
        <div className="text-[10px] tracking-label-sm uppercase text-white/40 tabular-nums">
          {achievement.year}
        </div>
      </div>

      {/* Body: icon + title + project */}
      <div className="px-5 md:px-6 pt-6 pb-7 md:pb-8">
        <div className="flex items-start gap-4 mb-5">
          <div className="shrink-0 w-11 h-11 rounded-full border border-white/15 flex items-center justify-center text-white/70 group-hover:border-amber-300/40 group-hover:text-amber-200 transition-colors">
            <Sparkle size={16} />
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-[9px] tracking-label-sm uppercase text-amber-200/70 mb-1.5">
              {achievement.kind}
            </div>
            <h3 className="font-serif text-xl md:text-2xl font-medium tracking-display text-white leading-snug">
              {achievement.title}
            </h3>
          </div>
        </div>

        <div className="text-[12px] text-white/50 leading-relaxed border-t border-white/[0.06] pt-4">
          <span className="text-[10px] tracking-label-sm uppercase text-white/40 mr-2">
            For
          </span>
          {achievement.project}
        </div>
      </div>

      {/* Footer: View button + download shortcut */}
      <div className="absolute inset-x-0 bottom-0 flex items-stretch border-t border-white/[0.06]">
        <button
          type="button"
          onClick={onOpen}
          className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 text-[10px] tracking-label-sm uppercase text-white/70 hover:text-black hover:bg-white font-semibold transition-all group/btn"
        >
          View
          <ArrowUpRight
            size={13}
            className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform"
          />
        </button>
        <a
          href={achievement.pdf}
          download
          aria-label={`Download ${achievement.title} PDF`}
          className="w-12 inline-flex items-center justify-center border-l border-white/[0.06] text-white/40 hover:text-white hover:bg-white/5 transition-all"
        >
          <Download size={13} />
        </a>
      </div>
    </div>
  )
}
