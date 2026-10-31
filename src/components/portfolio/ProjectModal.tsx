'use client'

import { useEffect } from 'react'
import { ArrowUpRight, Sparkle } from './icons'
import type { Project } from './projects-data'

type ProjectModalProps = {
  project: Project | null
  onClose: () => void
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  // Esc to close + body scroll lock while modal is open.
  useEffect(() => {
    if (!project) return

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [project, onClose])

  if (!project) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end md:items-center justify-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close project details"
        onClick={onClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-md cursor-default"
        style={{ animation: 'fade-in 300ms ease-out' }}
      />

      {/* Panel */}
      <div
        className="relative w-full md:max-w-5xl max-h-[92vh] md:max-h-[88vh] overflow-y-auto bg-[#0c0c0f] border-t md:border border-white/10 md:rounded-2xl shadow-[0_-20px_60px_rgba(0,0,0,0.5)]"
        style={{ animation: 'slide-up 400ms cubic-bezier(0.16, 1, 0.3, 1)' }}
      >
        {/* Sticky top bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 md:px-8 py-4 bg-[#0c0c0f]/90 backdrop-blur-md border-b border-white/[0.06]">
          <div className="min-w-0">
            <div className="text-[10px] tracking-label uppercase text-white/40">
              Case Study · {project.year}
            </div>
            <h2
              id="project-modal-title"
              className="font-serif text-xl md:text-2xl font-medium tracking-display text-white truncate mt-0.5"
            >
              {project.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="shrink-0 w-10 h-10 rounded-full border border-white/15 hover:border-white/40 hover:bg-white/5 text-white/70 hover:text-white flex items-center justify-center transition-all"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
            >
              <path d="M6 6L18 18M18 6L6 18" />
            </svg>
          </button>
        </div>

        {/* Hero image */}
        <div className="relative aspect-[16/9] md:aspect-[2/1] overflow-hidden">
          <img
            src={project.thumbnail}
            alt={project.title}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c0f] via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 md:bottom-8 md:left-8 right-6 md:right-8">
            <div className="text-[11px] tracking-label-sm uppercase text-white/60 mb-3">
              {project.category}
            </div>
            <p className="font-serif text-2xl md:text-3xl lg:text-4xl font-light italic tracking-display text-white leading-[1.15] max-w-3xl">
              “{project.tagline}”
            </p>
          </div>
        </div>

        {/* Body */}
        <div className="px-6 md:px-8 py-10 md:py-12">
          {/* Quick facts */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/[0.06] rounded-xl overflow-hidden mb-12">
            <FactCell label="Client" value={project.client} />
            <FactCell label="Role" value={project.role} />
            <FactCell label="Duration" value={project.duration} />
            <FactCell label="Timeline" value={project.timeline} />
          </div>

          {/* Summary */}
          <Section title="Overview">
            <p className="text-white/80 text-[15px] md:text-base leading-relaxed whitespace-pre-line">
              {project.summary}
            </p>
          </Section>

          {/* Problem */}
          <Section title="The Problem">
            <p className="text-white/75 text-[14px] md:text-[15px] leading-relaxed whitespace-pre-line">
              {project.problem}
            </p>
          </Section>

          {/* Approach */}
          <Section title="The Approach">
            <p className="text-white/75 text-[14px] md:text-[15px] leading-relaxed whitespace-pre-line">
              {project.approach}
            </p>
          </Section>

          {/* Outcome */}
          <Section title="The Outcome">
            <p className="text-white/75 text-[14px] md:text-[15px] leading-relaxed whitespace-pre-line">
              {project.outcome}
            </p>
          </Section>

          {/* Metrics */}
          <Section title="By the Numbers">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {project.metrics.map((m) => (
                <div
                  key={m.label}
                  className="bg-white/[0.04] border border-white/[0.06] rounded-xl p-5"
                >
                  <div className="font-serif text-3xl md:text-4xl font-light tracking-display text-white tabular-nums">
                    {m.value}
                  </div>
                  <div className="mt-2 text-[10px] tracking-label-sm uppercase text-white/50">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </Section>

          {/* Tools */}
          <Section title="Tools & Stack">
            <div className="flex flex-wrap gap-2">
              {project.tools.map((tool) => (
                <span
                  key={tool}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-[12px] text-white/75"
                >
                  <span className="w-1 h-1 rounded-full bg-white/40" />
                  {tool}
                </span>
              ))}
            </div>
          </Section>

          {/* Team */}
          <Section title="Team">
            <p className="text-white/70 text-[14px] md:text-[15px] leading-relaxed">
              {project.team}
            </p>
          </Section>

          {/* Pull quote */}
          {project.quote && (
            <div className="mt-14 relative bg-white/[0.03] border border-white/[0.08] rounded-2xl p-8 md:p-12 overflow-hidden">
              <Sparkle
                size={28}
                className="absolute top-6 right-6 text-white/15"
              />
              <blockquote className="font-serif text-xl md:text-2xl lg:text-3xl font-light italic tracking-display text-white/90 leading-[1.3] max-w-3xl">
                “{project.quote.text}”
              </blockquote>
              <div className="mt-6 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-white/30 to-white/5 border border-white/15 flex items-center justify-center font-serif text-sm text-white">
                  {project.quote.author
                    .split(' ')
                    .map((s) => s[0])
                    .slice(0, 2)
                    .join('')}
                </div>
                <div>
                  <div className="text-[13px] text-white">
                    {project.quote.author}
                  </div>
                  <div className="text-[11px] text-white/50 tracking-label-sm uppercase mt-0.5">
                    {project.quote.title}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* CTA */}
          <div className="mt-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-8 border-t border-white/[0.08]">
            <div className="text-[12px] text-white/50 max-w-md">
              Want a deeper dive? I&apos;m happy to walk through the Figma
              file, the prototype, or the engineering handoff.
            </div>
            <a
              href="#contact"
              onClick={onClose}
              className="inline-flex items-center gap-2 bg-white text-black text-[11px] font-semibold tracking-label-sm uppercase pl-6 pr-5 py-3.5 rounded-full hover:gap-3 transition-all duration-300 whitespace-nowrap"
            >
              Start a Project
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </div>

      {/* Animations injected once via a <style> tag */}
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(40px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  )
}

function FactCell({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-black/40 p-4 md:p-5">
      <div className="text-[10px] tracking-label-sm uppercase text-white/40 mb-1.5">
        {label}
      </div>
      <div className="text-[13px] md:text-sm text-white/85 leading-snug">
        {value}
      </div>
    </div>
  )
}

function Section({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <section className="mb-10 md:mb-12 last:mb-0">
      <div className="flex items-center gap-3 mb-4">
        <span className="h-px w-6 bg-white/20" />
        <h3 className="text-[11px] tracking-label uppercase text-white/55">
          {title}
        </h3>
      </div>
      {children}
    </section>
  )
}
