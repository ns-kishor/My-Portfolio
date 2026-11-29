'use client'

import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import {
  ArrowUpRight,
  Award,
  Calendar,
  GraduationCap,
  Sparkle,
} from './icons'

export interface EducationItem {
  id: string
  title: string
  organization: string
  period: string
  status: string
  description: string
  side: 'left' | 'right'
  category: string
  certificateUrl?: string
  certificateLabel?: string
  highlight?: boolean
}

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    id: 'edu-1',
    title: 'UI/UX Design',
    organization: 'FutureNation',
    period: '2025 — 2026',
    status: 'Certified',
    description:
      'Completed an intensive industry-standard curriculum focusing on user-centered interface architecture, design systems, and heuristic evaluation in Figma. Mastered end-to-end UX wireframing, high-fidelity prototyping, and WCAG-compliant design principles.',
    side: 'left',
    category: 'UI/UX & Product Design',
    certificateUrl: '/certificates/ui-ux-design-certificate.pdf',
    certificateLabel: 'View Certificate',
  },
  {
    id: 'edu-2',
    title: 'Business Logic & Fundamentals',
    organization: 'Arpara-Kursheil High School',
    period: '2023 — 2025',
    status: 'Completed',
    description:
      'Built a rigorous secondary education foundation in mathematical modeling, commercial principles, and analytical logic. Cultivated disciplined problem-solving methodologies that directly inform technical design architectures.',
    side: 'right',
    category: 'Secondary & Business Logic',
    certificateUrl: '/certificates/ssc-marksheet.pdf',
    certificateLabel: 'View Certificate',
  },
  {
    id: 'edu-3',
    title: 'Data Analysis with Excel',
    organization: 'FutureNation',
    period: '2025',
    status: 'Certified',
    description:
      'Mastered advanced spreadsheet engineering, pivot modeling, statistical formulas, and automated workbook workflows. Transformed complex datasets into actionable visualization dashboards to drive informed business decisions.',
    side: 'left',
    category: 'Data Science & Analytics',
    certificateUrl: '/certificates/data-analysis-with-excel-certificate.pdf',
    certificateLabel: 'View Certificate',
  },
  {
    id: 'edu-4',
    title: 'Software Engineering',
    organization: 'Khulna Polytechnic Institute',
    period: '2025 — 2029 (Studying)',
    status: 'Studying (Running Now)',
    description:
      'Currently pursuing a four-year engineering diploma encompassing computer science foundations, algorithm design, and system architecture. Engaging in hands-on technical training spanning database engineering, web technologies, and software development lifecycles.',
    side: 'right',
    category: 'Computer Science & Tech',
    certificateLabel: 'Coming Soon',
    highlight: true,
  },
  {
    id: 'edu-5',
    title: 'Prompt Engineering GitHub Copilot',
    organization: 'SimpliLearn',
    period: '2022',
    status: 'Certified',
    description:
      'Specialized certification in generative AI prompting frameworks, contextual code generation, and developer workflow acceleration. Harnessing GitHub Copilot to optimize development velocity, code quality, and structured AI pair programming.',
    side: 'left',
    category: 'Generative AI & Productivity',
    certificateUrl: '/certificates/prompt-engineering-github-copilot.pdf',
    certificateLabel: 'View Certificate',
  },
]

export function EducationTimeline() {
  const containerRef = useRef<HTMLDivElement>(null)

  // Scroll-linked progress for central glowing timeline spine
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 80%', 'end 70%'],
  })

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 24,
    restDelta: 0.001,
  })

  return (
    <section
      id="education"
      ref={containerRef}
      className="relative py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 md:px-10">
        {/* Section Header */}
      <div className="flex flex-col items-center text-center mb-12 sm:mb-16 md:mb-24">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/10 text-[9px] sm:text-[10px] font-medium tracking-label uppercase text-emerald-400 mb-3 sm:mb-4"
        >
          <GraduationCap size={14} className="text-emerald-400" />
          Academic &amp; Professional Qualifications
        </motion.div>

        <motion.h3
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif text-2xl sm:text-4xl md:text-5xl font-medium tracking-display text-white"
        >
          Education <span className="italic font-light text-white/70">Qualification</span>
          <span className="text-emerald-400">.</span>
        </motion.h3>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-2.5 sm:mt-3.5 text-[12.5px] sm:text-[13px] md:text-[14px] text-white/55 max-w-xl leading-relaxed px-2"
        >
          Verified academic credentials, specialized design degrees, and certified engineering proficiencies.
        </motion.p>
      </div>

      {/* Timeline Tree */}
      <div className="relative max-w-[1100px] mx-auto px-1 sm:px-6">
        {/* Background base guide line */}
        <div className="absolute left-4 sm:left-6 md:left-1/2 -translate-x-1/2 top-4 bottom-4 w-[2px] bg-white/[0.08] pointer-events-none" />

        {/* Dynamic Glowing Progress Line */}
        <motion.div
          style={{ scaleY }}
          className="origin-top absolute left-4 sm:left-6 md:left-1/2 -translate-x-1/2 top-4 bottom-4 w-[2px] bg-gradient-to-b from-emerald-400 via-teal-300 to-emerald-500 shadow-[0_0_14px_rgba(52,211,153,0.8)] z-10 pointer-events-none"
        />

        {/* Timeline Items */}
        <div className="space-y-8 sm:space-y-12 md:space-y-16">
          {EDUCATION_ITEMS.map((item, index) => {
            const isLeft = item.side === 'left'

            return (
              <div
                key={item.id}
                className="relative flex flex-col md:flex-row items-center w-full"
              >
                {/* Central Timeline Node (Bullet) */}
                <div className="absolute left-4 sm:left-6 md:left-1/2 -translate-x-1/2 top-7 md:top-1/2 md:-translate-y-1/2 z-20">
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{
                      duration: 0.5,
                      delay: 0.12 * index,
                      type: 'spring',
                      stiffness: 260,
                      damping: 20,
                    }}
                    className={`relative w-4 sm:w-5 h-4 sm:h-5 rounded-full bg-[#0a0a0c] border-2 ${
                      item.highlight
                        ? 'border-emerald-400 shadow-[0_0_16px_rgba(52,211,153,0.8)]'
                        : 'border-white/40 group-hover:border-emerald-400 shadow-[0_0_10px_rgba(255,255,255,0.2)]'
                    } flex items-center justify-center transition-all duration-500`}
                  >
                    <div
                      className={`w-1.5 sm:w-2 h-1.5 sm:h-2 rounded-full ${
                        item.highlight ? 'bg-emerald-400' : 'bg-white/80'
                      }`}
                    />
                    {item.highlight && (
                      <span className="absolute -inset-1.5 rounded-full bg-emerald-400/30 animate-ping pointer-events-none" />
                    )}
                  </motion.div>
                </div>

                {/* Card Container */}
                <div
                  className={`w-full pl-9 sm:pl-14 md:pl-0 flex ${
                    isLeft ? 'md:justify-start' : 'md:justify-end'
                  }`}
                >
                  <motion.div
                    initial={{
                      opacity: 0,
                      x: isLeft ? -25 : 25,
                      y: 20,
                    }}
                    whileInView={{
                      opacity: 1,
                      x: 0,
                      y: 0,
                    }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.6,
                      delay: 0.08 * index,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    whileHover={{
                      y: -4,
                      transition: { duration: 0.3, ease: 'easeOut' },
                    }}
                    className="relative w-full md:w-[calc(50%-40px)] group"
                  >
                    {/* Speech Bubble Arrow Notch — Desktop (Points inward to center line) */}
                    {isLeft ? (
                      <div className="hidden md:block absolute top-1/2 -translate-y-1/2 -right-[9px] w-4 h-4 bg-[#0e0e12] border-t border-r border-white/10 group-hover:border-emerald-400/40 rotate-45 transition-colors duration-500 z-10 pointer-events-none" />
                    ) : (
                      <div className="hidden md:block absolute top-1/2 -translate-y-1/2 -left-[9px] w-4 h-4 bg-[#0e0e12] border-b border-l border-white/10 group-hover:border-emerald-400/40 rotate-45 transition-colors duration-500 z-10 pointer-events-none" />
                    )}

                    {/* Speech Bubble Arrow Notch — Mobile (Always points left to timeline) */}
                    <div className="md:hidden absolute top-7 -left-[7px] w-3.5 h-3.5 bg-[#0e0e12] border-b border-l border-white/10 group-hover:border-emerald-400/40 rotate-45 transition-colors duration-500 z-10 pointer-events-none" />

                    {/* Card Surface */}
                    <div className="relative p-4 sm:p-7 md:p-8 rounded-xl sm:rounded-2xl bg-[#0e0e12]/95 backdrop-blur-md border border-white/10 group-hover:border-emerald-400/40 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.6)] group-hover:shadow-[0_15px_40px_-10px_rgba(52,211,153,0.14)] transition-all duration-500 overflow-hidden">
                      {/* Subtle ambient light gradient flare */}
                      <div className="absolute top-0 right-0 w-36 h-36 bg-emerald-500/[0.04] rounded-full blur-2xl group-hover:bg-emerald-500/[0.09] transition-all duration-700 pointer-events-none" />

                      {/* Header: Badges */}
                      <div className="relative z-10">
                        <div className="flex items-center justify-between gap-2 sm:gap-3 mb-2.5 sm:mb-3 flex-wrap">
                          <span className="inline-flex items-center gap-1.5 text-[9px] sm:text-[10px] tracking-label uppercase text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 px-2 sm:px-2.5 py-0.5 rounded-full font-medium">
                            <Sparkle size={11} className="text-emerald-400" />
                            {item.category}
                          </span>
                          <span className="inline-flex items-center gap-1.5 text-[9px] sm:text-[10px] tracking-label-sm uppercase text-white/50 bg-white/[0.04] border border-white/[0.08] px-2 sm:px-2.5 py-0.5 rounded-full">
                            <Award size={11} className="text-white/40" />
                            {item.status}
                          </span>
                        </div>

                        {/* Title */}
                        <h4 className="text-[16px] sm:text-[18px] md:text-[19px] font-semibold tracking-tight text-white group-hover:text-emerald-300 transition-colors leading-snug">
                          {item.title}
                        </h4>

                        {/* Subtitle / Organization & Year */}
                        <div className="flex items-center gap-2 text-[12.5px] sm:text-[13px] md:text-[13.5px] text-white/75 font-medium mt-1 sm:mt-1.5 flex-wrap">
                          <span className="text-white/90 font-medium">
                            {item.organization}
                          </span>
                          <span className="text-white/30">•</span>
                          <span className="inline-flex items-center gap-1.5 text-emerald-400 font-mono text-[11.5px] sm:text-[12px] tabular-nums">
                            <Calendar size={13} className="text-emerald-400/80" />
                            {item.period}
                          </span>
                        </div>

                        {/* Description (2 sentences) */}
                        <p className="mt-2.5 sm:mt-3.5 text-[12.5px] sm:text-[13px] md:text-[13.5px] leading-relaxed text-white/60 font-light">
                          {item.description}
                        </p>

                        {/* View Certificate Button or Coming Soon Badge */}
                        <div className="mt-4 sm:mt-5 pt-3 sm:pt-4 border-t border-white/[0.06] flex items-center justify-start">
                          {item.certificateUrl ? (
                            <a
                              href={item.certificateUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-lg bg-emerald-400/10 hover:bg-emerald-400/20 text-emerald-300 hover:text-emerald-200 border border-emerald-400/25 hover:border-emerald-400/50 text-[11.5px] sm:text-[12px] font-medium tracking-wide transition-all duration-300 group/btn"
                            >
                              <span>View Certificate</span>
                              <ArrowUpRight
                                size={14}
                                className="text-emerald-400 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform duration-200"
                              />
                            </a>
                          ) : (
                            <span className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-lg bg-white/[0.03] text-white/40 border border-white/[0.08] text-[10.5px] sm:text-[11px] font-medium tracking-wide cursor-not-allowed">
                              <span className="w-1.5 h-1.5 rounded-full bg-amber-400/70 animate-pulse" />
                              Certificate Coming Soon
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            )
          })}
        </div>

        {/* View My Resume Action Block */}
        <div className="mt-14 sm:mt-20 md:mt-24 text-center px-2">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="relative inline-flex flex-col sm:flex-row items-center gap-3 sm:gap-4 p-3 sm:p-2.5 rounded-2xl sm:rounded-full bg-white/[0.02] border border-white/[0.08] backdrop-blur-md w-full max-w-lg sm:w-auto"
          >
            <div className="px-3 sm:px-5 py-1 sm:py-2 text-[12px] md:text-[13px] text-white/60 text-center">
              Want to review my comprehensive work history &amp; credentials?
            </div>
            <a
              href="/certificates/my-business-resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-full bg-emerald-400 text-black hover:bg-emerald-300 font-medium text-[13px] tracking-wide shadow-[0_0_25px_rgba(52,211,153,0.3)] hover:shadow-[0_0_35px_rgba(52,211,153,0.5)] transition-all duration-300 active:scale-95"
            >
              <span>View My Resume</span>
              <ArrowUpRight size={15} className="text-black" />
            </a>
          </motion.div>
        </div>
      </div>
    </div>
  </section>
)
}
