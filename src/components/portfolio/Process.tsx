'use client'

import { useEffect, useState } from 'react'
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
  /**
   * Animation Sequence State:
   * 0 -> Node 0 rotating light beam (Discover)
   * 1 -> Node 0 completed (shows Checkmark)
   * 2 -> Line 0->1 active (traveling light beam)
   * 3 -> Node 1 rotating light beam (Define)
   * 4 -> Node 1 completed
   * 5 -> Line 1->2 active
   * 6 -> Node 2 rotating light beam (Design)
   * 7 -> Node 2 completed
   * 8 -> Line 2->3 active
   * 9 -> Node 3 rotating light beam (Develop)
   * 10 -> Node 3 completed
   * 11 -> Line 3->4 active
   * 12 -> Node 4 rotating light beam (Deliver)
   * 13 -> Node 4 completed (All 5 nodes checked)
   * 14 -> 5-second pause with all completed, then resets to 0
   */
  const [animStage, setAnimStage] = useState<number>(0)

  useEffect(() => {
    let timer: NodeJS.Timeout

    if (animStage === 0 || animStage === 3 || animStage === 6 || animStage === 9 || animStage === 12) {
      // Circle rotating light duration: 1.5s (smooth full rotation)
      timer = setTimeout(() => {
        setAnimStage((prev) => prev + 1)
      }, 1500)
    } else if (animStage === 1 || animStage === 4 || animStage === 7 || animStage === 10) {
      // Brief pause to show checkmark before line travels: 300ms
      timer = setTimeout(() => {
        setAnimStage((prev) => prev + 1)
      }, 300)
    } else if (animStage === 2 || animStage === 5 || animStage === 8 || animStage === 11) {
      // Connector line light beam traveling time: 1000ms
      timer = setTimeout(() => {
        setAnimStage((prev) => prev + 1)
      }, 1000)
    } else if (animStage === 13) {
      // All nodes finished, keep completed for 5000ms (5 seconds) as requested
      timer = setTimeout(() => {
        setAnimStage(0)
      }, 5000)
    }

    return () => clearTimeout(timer)
  }, [animStage])

  // Helper checks for each node
  const isNodeSpinning = (index: number) => animStage === index * 3
  const isNodeCompleted = (index: number) => animStage >= index * 3 + 1
  const isLineActive = (index: number) => animStage === index * 3 + 2

  return (
    <section id="about" className="relative py-16 sm:py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 md:px-10">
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

        {/* Steps container */}
        <div className="relative">
          {/* Base connector line on desktop */}
          <div className="hidden md:block absolute top-[28px] left-[5%] right-[5%] h-px bg-white/[0.08] z-0" />

          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-4 relative z-10">
            {STEPS.map((step, i) => {
              const Icon = step.icon
              const spinning = isNodeSpinning(i)
              const completed = isNodeCompleted(i)
              const lineActive = isLineActive(i)

              return (
                <div key={step.no} className="relative flex flex-col">
                  {/* Active traveling beam line to next node (desktop only) */}
                  {i < STEPS.length - 1 && (
                    <div className="hidden md:block absolute top-[28px] left-[50%] w-full h-[2px] z-0 overflow-hidden pointer-events-none">
                      {lineActive && <div className="process-line-beam" />}
                      {animStage > i * 3 + 2 && (
                        <div className="absolute inset-0 bg-gradient-to-r from-emerald-400/40 via-white/30 to-emerald-400/40 opacity-70" />
                      )}
                    </div>
                  )}

                  {/* Node & Content */}
                  <Reveal delay={i * 80}>
                    <div className="flex md:block items-center gap-4 md:gap-0">
                      {/* Circle Node with Lighting Beam Effect */}
                      <div className="relative shrink-0 md:mb-6">
                        <div
                          className={`relative w-14 h-14 rounded-full p-[2px] transition-all duration-500 overflow-hidden ${
                            spinning
                              ? 'scale-105 shadow-[0_0_25px_rgba(52,211,153,0.6),0_0_10px_rgba(255,255,255,0.8)]'
                              : completed
                              ? 'shadow-[0_0_15px_rgba(52,211,153,0.35)]'
                              : ''
                          }`}
                        >
                          {/* Rotating Conic Light Beam (Active when node is spinning) */}
                          {spinning && <div className="process-node-beam" />}

                          {/* Completed static glowing border */}
                          {completed && !spinning && (
                            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-emerald-500/80 via-white/60 to-emerald-400/80" />
                          )}

                          {/* Inner dark circle */}
                          <div className="relative z-10 w-full h-full rounded-full bg-[#0c0c10] border border-white/10 flex items-center justify-center transition-colors">
                            {/* Icon or Checkmark */}
                            {completed ? (
                              <svg
                                width="20"
                                height="20"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="text-emerald-400 animate-in zoom-in-75 duration-300 drop-shadow-[0_0_6px_rgba(52,211,153,0.8)]"
                              >
                                <polyline points="20 6 9 17 4 12" />
                              </svg>
                            ) : (
                              <div
                                className={`transition-all duration-300 ${
                                  spinning ? 'text-white scale-110 drop-shadow-[0_0_8px_rgba(255,255,255,0.7)]' : 'text-white/70'
                                }`}
                              >
                                <Icon size={20} />
                              </div>
                            )}

                            {/* Number Badge */}
                            <span
                              className={`absolute -top-1.5 -right-1.5 text-[9px] tracking-label-sm font-semibold px-1.5 py-0.5 rounded-full border transition-all duration-500 ${
                                completed
                                  ? 'bg-emerald-950/80 text-emerald-300 border-emerald-500/40 shadow-[0_0_8px_rgba(52,211,153,0.3)]'
                                  : spinning
                                  ? 'bg-[#15151c] text-white border-white/40'
                                  : 'bg-[#0a0a0c] text-white/40 border-white/10'
                              }`}
                            >
                              {step.no}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Title & Description */}
                      <div className="md:mt-0">
                        <h4
                          className={`font-serif text-xl md:text-2xl font-medium tracking-display md:mb-2 transition-colors duration-300 ${
                            completed || spinning ? 'text-white' : 'text-white/80'
                          }`}
                        >
                          {step.title}
                        </h4>
                        <p className="text-[12px] md:text-[13px] leading-relaxed text-white/55 max-w-[240px]">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
