'use client'

import { useState } from 'react'
import { ArrowRight, ArrowUpRight, Plus } from './icons'
import { Reveal } from './Reveal'
import { ProjectModal } from './ProjectModal'
import { PROJECTS, type Project } from './projects-data'

export function Work() {
  const [active, setActive] = useState<Project | null>(null)

  return (
    <section id="work" className="relative py-16 sm:py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 md:px-10">
        {/* Section header */}
        <Reveal>
          <div className="flex items-end justify-between mb-12 md:mb-16">
            <div>
              <div className="flex items-center gap-3 mb-5">
                <span className="text-[10px] tracking-label uppercase text-white/40">
                  01
                </span>
                <span className="h-px w-10 bg-white/20" />
                <span className="text-[10px] tracking-label uppercase text-white/50">
                  Featured Work
                </span>
              </div>
              <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium tracking-display text-white leading-[1.05]">
                Selected
                <br />
                <span className="italic font-light text-white/70">
                  projects
                </span>
                <span className="text-white/30">.</span>
              </h2>
            </div>
            <a
              href="#contact"
              className="hidden md:inline-flex items-center gap-2 text-[11px] tracking-label-sm uppercase text-white/60 hover:text-white transition-colors group"
            >
              Start a Project
              <ArrowRight
                size={14}
                className="group-hover:translate-x-1 transition-transform"
              />
            </a>
          </div>
        </Reveal>

        {/* Project grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
          {PROJECTS.map((project, i) => (
            <Reveal
              key={project.slug}
              delay={(i % 2) * 100}
              className={project.span === 'wide' ? 'md:col-span-2' : ''}
            >
              <ProjectCard
                project={project}
                onOpen={() => setActive(project)}
              />
            </Reveal>
          ))}
        </div>

        {/* Mobile-only explore link */}
        <div className="mt-10 md:hidden">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-[11px] tracking-label-sm uppercase text-white/60"
          >
            Start a Project
            <ArrowRight size={14} />
          </a>
        </div>
      </div>

      {/* Modal */}
      <ProjectModal project={active} onClose={() => setActive(null)} />
    </section>
  )
}

function ProjectCard({
  project,
  onOpen,
}: {
  project: Project
  onOpen: () => void
}) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`View case study: ${project.title}`}
      className="card-hover group relative block w-full text-left rounded-2xl overflow-hidden border border-white/[0.08] bg-black/50 backdrop-blur-md cursor-pointer"
    >
      {/* Image */}
      <div className="relative aspect-[16/9] overflow-hidden">
        <img
          src={project.thumbnail}
          alt={`${project.title} — UI/UX Case Study by NS Kishor (Kishor Biswas)`}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
          loading="lazy"
          decoding="async"
          width={1280}
          height={720}
        />
        {/* Color wash */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-500" />

        {/* Year badge */}
        <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-[10px] tracking-label-sm uppercase text-white/80 border border-white/10">
          {project.year}
        </div>

        {/* "View case study" hint that appears on hover */}
        <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-white text-black text-[10px] tracking-label-sm uppercase font-semibold opacity-90 sm:opacity-0 sm:-translate-y-1 sm:group-hover:opacity-100 sm:group-hover:translate-y-0 transition-all duration-300 shadow-md">
          Case Study
        </div>

        {/* Tagline overlay (visible on hover on desktop, always visible subtly or on tap) */}
        <div className="hidden sm:block absolute bottom-4 left-4 right-16 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
          <p className="font-serif text-sm md:text-base lg:text-lg italic text-white/90 leading-snug line-clamp-2 drop-shadow-md">
            {project.tagline}
          </p>
        </div>

        {/* Circular arrow */}
        <div className="absolute bottom-4 right-4 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white text-black flex items-center justify-center transition-transform duration-500 group-hover:rotate-45 shadow-lg">
          <ArrowUpRight size={15} />
        </div>
      </div>

      {/* Caption */}
      <div className="flex items-end justify-between p-5 sm:p-6 md:p-7">
        <div className="min-w-0 pr-2">
          <div className="text-[10px] sm:text-[11px] tracking-label-sm uppercase text-white/50 mb-1.5 truncate">
            {project.category}
          </div>
          <h3 className="font-serif text-xl sm:text-2xl md:text-3xl font-medium tracking-display text-white">
            {project.title}
          </h3>
        </div>
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <span className="hidden md:inline text-[10px] tracking-label-sm uppercase text-white/40">
            Read more
          </span>
          <Plus
            size={18}
            className="text-white/40 group-hover:text-white group-hover:rotate-90 transition-all duration-500"
          />
        </div>
      </div>
    </button>
  )
}
