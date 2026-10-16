'use client'

import {
  Code,
  Cube,
  Cursor,
  Layers,
  Monitor,
  PenNib,
  Sparkle,
} from './icons'
import { Reveal } from './Reveal'

const CAPABILITIES = [
  {
    icon: Monitor,
    title: 'UI / UX Design',
    description:
      'End-to-end interface design for web and mobile — from information architecture and wireframes to high-fidelity flows and design systems that scale with your team.',
  },
  {
    icon: PenNib,
    title: 'Brand Identity',
    description:
      'Visual systems that feel inevitable. Logos, typography, color, motion principles, and the brand guidelines that keep everything coherent across every touchpoint.',
  },
  {
    icon: Cursor,
    title: 'Interaction Design',
    description:
      'Micro-interactions, transitions, and motion that make products feel alive. Prototyped in Framer or code so you feel the result before it ships.',
  },
  {
    icon: Layers,
    title: 'Design Systems',
    description:
      'Component libraries, tokens, and documentation that let designers and engineers move fast without breaking the visual contract.',
  },
  {
    icon: Cube,
    title: 'Prototyping',
    description:
      'High-fidelity, interactive prototypes that resolve the messy edge cases static screens hide — perfect for user testing or investor demos.',
  },
  {
    icon: Code,
    title: 'Design Engineering',
    description:
      'Production-ready React + Tailwind handoff. I bridge the gap between design and engineering so the shipped product matches the comp pixel-for-pixel.',
  },
]

const TOOLS = [
  'Figma',
  'Framer',
  'Adobe Photoshop',
  'Adobe Illustrator',
  'Adobe XD',
  'Blender',
  'Webflow',
  'Cinema 4D',
  'Notion',
  'Linear',
]

const CERTS = [
  {
    title: 'BFA, Communication Design',
    org: 'Futurenation Design Systems',
    year: '2022',
  },
  {
    title: 'Interaction Design Specialization',
    org: 'Google Skill Development, Coursera',
    year: '2022',
  },
  {
    title: 'Advanced Prototyping',
    org: 'Google Skill Development, Coursera',
    year: '2024',
  },
]

export function Capabilities() {
  return (
    <section id="capabilities" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        {/* Section header */}
        <Reveal>
          <div className="mb-14 md:mb-20 max-w-3xl">
            <div className="flex items-center gap-3 mb-5">
              <span className="text-[10px] tracking-label uppercase text-white/40">
                02
              </span>
              <span className="h-px w-10 bg-white/20" />
              <span className="text-[10px] tracking-label uppercase text-white/50">
                Capabilities
              </span>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium tracking-display text-white leading-[1.05]">
              What I bring to
              <br />
              <span className="italic font-light text-white/70">the table</span>
              <span className="text-white/30">.</span>
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left — core capabilities */}
          <div className="lg:col-span-7">
            <Reveal>
              <div className="flex items-center gap-2 mb-8">
                <Sparkle size={14} className="text-white/50" />
                <h3 className="text-[11px] tracking-label uppercase text-white/50">
                  Core Capabilities
                </h3>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-white/[0.06] rounded-2xl overflow-hidden">
              {CAPABILITIES.map((cap, i) => {
                const Icon = cap.icon
                return (
                  <Reveal key={cap.title} delay={(i % 2) * 80}>
                    <div className="bg-black/40 backdrop-blur-md p-6 md:p-7 h-full group hover:bg-black/20 transition-colors duration-500">
                      <div className="w-10 h-10 rounded-lg border border-white/15 flex items-center justify-center text-white/70 group-hover:text-white group-hover:border-white/40 transition-colors mb-5">
                        <Icon size={18} />
                      </div>
                      <h4 className="text-[12px] tracking-label-sm uppercase font-semibold text-white mb-3">
                        {cap.title}
                      </h4>
                      <p className="text-[13px] leading-relaxed text-white/55">
                        {cap.description}
                      </p>
                    </div>
                  </Reveal>
                )
              })}
            </div>
          </div>

          {/* Right — tools + certs */}
          <div className="lg:col-span-5 lg:pl-8">
            <Reveal delay={120}>
              <div className="bg-black/40 backdrop-blur-md border border-white/[0.08] rounded-2xl p-7 md:p-8">
                {/* Tools */}
                <div className="flex items-center gap-2 mb-6">
                  <Sparkle size={14} className="text-white/50" />
                  <h3 className="text-[11px] tracking-label uppercase text-white/50">
                    Tools &amp; Technologies
                  </h3>
                </div>

                <div className="grid grid-cols-2 gap-x-4 gap-y-3 mb-10">
                  {TOOLS.map((tool) => (
                    <div
                      key={tool}
                      className="flex items-center gap-2 text-[13px] text-white/75 group cursor-default"
                    >
                      <span className="w-1 h-1 rounded-full bg-white/30 group-hover:bg-white transition-colors" />
                      {tool}
                    </div>
                  ))}
                </div>

                {/* Certs */}
                <div className="border-t border-white/[0.08] pt-7">
                  <div className="flex items-center gap-2 mb-6">
                    <Sparkle size={14} className="text-white/50" />
                    <h3 className="text-[11px] tracking-label uppercase text-white/50">
                      Certifications &amp; Education
                    </h3>
                  </div>
                  <div className="space-y-4">
                    {CERTS.map((cert) => (
                      <div
                        key={cert.title}
                        className="flex items-start justify-between gap-4 group"
                      >
                        <div>
                          <div className="text-[13px] text-white/85 group-hover:text-white transition-colors">
                            {cert.title}
                          </div>
                          <div className="text-[11px] text-white/45 mt-0.5">
                            {cert.org}
                          </div>
                        </div>
                        <div className="text-[11px] text-white/40 tabular-nums whitespace-nowrap pt-0.5">
                          {cert.year}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
