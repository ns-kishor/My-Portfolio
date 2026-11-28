'use client'

import {
  Code,
  Cube,
  Cursor,
  GraduationCap,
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
    category: 'Product Design',
    description:
      'End-to-end interface design for web & mobile — from information architecture, wireframing, and user journeys to pixel-perfect design systems.',
  },
  {
    icon: Code,
    title: 'Frontend Development',
    category: 'Engineering',
    description:
      'Building responsive, accessible, and high-performance user interfaces using modern HTML5, CSS3, JavaScript (ES6+), and React / Next.js.',
  },
  {
    icon: Layers,
    title: 'Tailwind CSS & Styling',
    category: 'Styling & Architecture',
    description:
      'Crafting scalable, clean, and maintainable responsive layouts with Tailwind CSS, custom design tokens, and consistent mobile-first styling.',
  },
  {
    icon: Cursor,
    title: 'Interaction & Motion',
    category: 'Animation & Feel',
    description:
      'Micro-interactions, smooth state transitions, and kinetic physics with Framer Motion that bring digital products to life seamlessly.',
  },
  {
    icon: PenNib,
    title: 'Brand Identity',
    category: 'Visual Systems',
    description:
      'Memorable visual identities: typography, color palettes, logomarks, art direction, and guidelines that keep products cohesive across all platforms.',
  },
  {
    icon: Cube,
    title: 'Design Systems & Prototyping',
    category: 'Design Systems',
    description:
      'Atomic component libraries, interactive high-fidelity prototypes in Figma and code that bridge the gap from concept to shipped product.',
  },
]

const EDUCATION = [
  {
    degree: 'BFA, Communication Design',
    institution: 'Futurenation Design Systems',
    timeline: '2018 — 2022',
    level: 'Bachelor Degree',
    description:
      'Four-year comprehensive degree focusing on visual hierarchy, typography systems, digital media, user research, and responsive brand identity architecture.',
  },
  {
    degree: 'Interaction Design Specialization',
    institution: 'Google Skill Development · Coursera',
    timeline: '2022 — 2023',
    level: 'Professional Specialization',
    description:
      'Advanced specialization covering cognitive user experience, accessibility compliance (WCAG), interface psychology, wireframing, and interactive prototyping.',
  },
  {
    degree: 'Higher Secondary Certificate (HSC) — Science',
    institution: 'Khulna Board',
    timeline: '2016 — 2018',
    level: 'Higher Secondary',
    description:
      'Rigorous academic training in analytical thinking, mathematics, physics, and computer fundamentals, forming the logical backbone for frontend engineering.',
  },
]

const TECH_STACK = [
  { category: 'Frontend Development', items: ['React', 'Next.js', 'JavaScript (ES6+)', 'Tailwind CSS', 'HTML5', 'CSS3', 'TypeScript'] },
  { category: 'Design & Prototyping', items: ['Figma', 'Framer', 'Adobe Photoshop', 'Adobe Illustrator', 'Adobe XD', 'Design Systems'] },
  { category: 'Tools & Workflow', items: ['Git & GitHub', 'VS Code', 'Vercel', 'Linear', 'Notion', 'Responsive Web Design'] },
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

            {/* Table 1 with animated border beam */}
            <div className="animated-border-box">
              <div className="animated-border-box-content bg-[#0d0d11]">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-white/[0.08] overflow-hidden rounded-[calc(1rem-1px)]">
                  {CAPABILITIES.map((cap, i) => {
                    const Icon = cap.icon
                    return (
                      <Reveal key={cap.title} delay={(i % 2) * 80}>
                        <div className="bg-[#0e0e12]/95 backdrop-blur-md p-6 sm:p-7 md:p-8 h-full flex flex-col justify-between group hover:bg-white/[0.04] transition-colors duration-500">
                          <div>
                            <div className="flex items-center justify-between mb-5">
                              <div className="w-10 h-10 rounded-xl border border-white/15 bg-white/[0.03] flex items-center justify-center text-white/80 group-hover:text-white group-hover:border-white/40 group-hover:bg-white/[0.08] transition-all">
                                <Icon size={18} />
                              </div>
                              <span className="text-[10px] tracking-label uppercase text-white/40 bg-white/[0.04] px-2.5 py-1 rounded-full border border-white/[0.06]">
                                {cap.category}
                              </span>
                            </div>
                            <h4 className="text-[14px] md:text-[15px] font-medium tracking-tight text-white mb-2.5">
                              {cap.title}
                            </h4>
                            <p className="text-[13px] leading-relaxed text-white/60">
                              {cap.description}
                            </p>
                          </div>
                        </div>
                      </Reveal>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* Educational Qualification (Below Core Capabilities) */}
            <div className="mt-10">
              <Reveal delay={100}>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <GraduationCap size={16} className="text-white/60" />
                    <h3 className="text-[11px] tracking-label uppercase text-white/50">
                      Educational Qualification
                    </h3>
                  </div>
                  <span className="text-[10px] tracking-label uppercase text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 px-2.5 py-1 rounded-full">
                    Academic Background
                  </span>
                </div>
              </Reveal>

              {/* Table with animated border beam */}
              <div className="animated-border-box">
                <div className="animated-border-box-content bg-[#0d0d11]">
                  <div className="divide-y divide-white/[0.06]">
                    {EDUCATION.map((edu, i) => (
                      <Reveal key={edu.degree} delay={i * 70}>
                        <div className="p-6 sm:p-7 md:p-8 bg-[#0e0e12]/95 backdrop-blur-md hover:bg-white/[0.04] transition-colors duration-500 group">
                          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-2.5">
                            <div>
                              <div className="flex items-center gap-2.5 flex-wrap">
                                <h4 className="text-[15px] md:text-[16px] font-medium tracking-tight text-white group-hover:text-emerald-300 transition-colors">
                                  {edu.degree}
                                </h4>
                                <span className="text-[9px] tracking-label uppercase text-white/50 bg-white/[0.05] px-2 py-0.5 rounded border border-white/10">
                                  {edu.level}
                                </span>
                              </div>
                              <div className="text-[13px] text-white/65 mt-1 font-medium">
                                {edu.institution}
                              </div>
                            </div>
                            <span className="text-[11px] tracking-label-sm uppercase text-white/40 tabular-nums shrink-0 self-start sm:self-auto bg-white/[0.02] sm:bg-transparent px-2.5 sm:px-0 py-1 sm:py-0 rounded border border-white/[0.06] sm:border-0">
                              {edu.timeline}
                            </span>
                          </div>
                          <p className="text-[13px] leading-relaxed text-white/55">
                            {edu.description}
                          </p>
                        </div>
                      </Reveal>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right — tools + certs */}
          <div className="lg:col-span-5 lg:pl-4">
            <Reveal delay={120}>
              {/* Table 2 with animated border beam */}
              <div className="animated-border-box">
                <div className="animated-border-box-content bg-[#0d0d11] p-6 sm:p-8 space-y-8">
                  {/* Tech & Tools */}
                  <div>
                    <div className="flex items-center gap-2 mb-6">
                      <Sparkle size={14} className="text-white/50" />
                      <h3 className="text-[11px] tracking-label uppercase text-white/50">
                        Tech Stack &amp; Tools
                      </h3>
                    </div>

                    <div className="space-y-5">
                      {TECH_STACK.map((group) => (
                        <div key={group.category} className="space-y-2.5">
                          <div className="text-[11px] tracking-label-sm uppercase text-white/40 font-medium">
                            {group.category}
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {group.items.map((item) => (
                              <span
                                key={item}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-[12px] text-white/80 hover:text-white hover:border-white/20 hover:bg-white/[0.08] transition-all cursor-default"
                              >
                                <span className="w-1 h-1 rounded-full bg-emerald-400/80" />
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Certifications */}
                  <div className="border-t border-white/[0.08] pt-7">
                    <div className="flex items-center gap-2 mb-5">
                      <Sparkle size={14} className="text-white/50" />
                      <h3 className="text-[11px] tracking-label uppercase text-white/50">
                        Professional Certifications
                      </h3>
                    </div>
                    <div className="space-y-4">
                      {CERTS.map((cert) => (
                        <div
                          key={cert.title}
                          className="flex items-start justify-between gap-4 p-3 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:border-white/[0.1] hover:bg-white/[0.04] transition-all group"
                        >
                          <div>
                            <div className="text-[13px] font-medium text-white/90 group-hover:text-white transition-colors">
                              {cert.title}
                            </div>
                            <div className="text-[11px] text-white/50 mt-0.5">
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
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
