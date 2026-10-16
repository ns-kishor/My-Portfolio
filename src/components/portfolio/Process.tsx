'use client'

import {
  Code,
  PenNib,
  Rocket,
  Search,
  Target,
} from './icons'
import { Reveal } from './Reveal'

const STEPS = [
  {
    no: '01',
    icon: Search,
    title: 'Discover',
    description:
      'Stakeholder interviews, audits, and research to map the territory before we draw the map.',
  },
  {
    no: '02',
    icon: Target,
    title: 'Define',
    description:
      'Synthesis into a sharp brief — problem, audience, success metrics, and the constraints we will design within.',
  },
  {
    no: '03',
    icon: PenNib,
    title: 'Design',
    description:
      'Concept exploration, wireframes, and high-fidelity screens. Tight feedback loops keep momentum high.',
  },
  {
    no: '04',
    icon: Code,
    title: 'Develop',
    description:
      'Production-ready React + Tailwind handoff with motion spec, tokens, and component documentation.',
  },
  {
    no: '05',
    icon: Rocket,
    title: 'Deliver',
    description:
      'Launch support, post-ship instrumentation, and a 30-day polish window to act on real-world usage.',
  },
]

export function Process() {
  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <Reveal>
          <div className="mb-14 md:mb-20 max-w-3xl">
            <div className="flex items-center gap-3 mb-5">
              <span className="text-[10px] tracking-label uppercase text-white/40">
                03
              </span>
              <span className="h-px w-10 bg-white/20" />
              <span className="text-[10px] tracking-label uppercase text-white/50">
                How I Work
              </span>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium tracking-display text-white leading-[1.05]">
              A process built
              <br />
              <span className="italic font-light text-white/70">
                for clarity
              </span>
              <span className="text-white/30">.</span>
            </h2>
          </div>
        </Reveal>

        {/* Steps */}
        <div className="relative">
          {/* Horizontal hairline on desktop */}
          <div className="hidden md:block absolute top-[27px] left-0 right-0 h-px bg-white/[0.08]" />

          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-4">
            {STEPS.map((step, i) => {
              const Icon = step.icon
              return (
                <Reveal key={step.no} delay={i * 90}>
                  <div className="relative">
                    {/* Node */}
                    <div className="flex md:block items-center gap-4 md:gap-0">
                      <div className="relative z-10 w-14 h-14 rounded-full bg-[#0a0a0c] border border-white/15 flex items-center justify-center text-white/80 md:mb-6">
                        <Icon size={20} />
                        <span className="absolute -top-2 -right-2 text-[9px] tracking-label-sm font-semibold text-white/40 bg-[#0a0a0c] px-1.5 py-0.5 rounded-full border border-white/10">
                          {step.no}
                        </span>
                      </div>
                      <div className="md:mt-0">
                        <h4 className="font-serif text-xl md:text-2xl font-medium tracking-display text-white md:mb-2">
                          {step.title}
                        </h4>
                        <p className="text-[12px] md:text-[13px] leading-relaxed text-white/55 max-w-[240px]">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
