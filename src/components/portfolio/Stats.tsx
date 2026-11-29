'use client'

import { Reveal } from './Reveal'

const STATS = [
  { number: '3+', label: 'Years Experience' },
  { number: '20+', label: 'Projects Shipped' },
  { number: '18+', label: 'Certifications & Awards' },
  { number: '98%', label: 'Client Satisfaction' },
]

export function Stats() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/[0.06] rounded-2xl overflow-hidden">
          {STATS.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 80}>
              <div className="bg-black/40 backdrop-blur-md p-8 md:p-10 h-full flex flex-col items-start">
                <div className="font-serif text-5xl md:text-6xl font-light tracking-display text-white tabular-nums">
                  {stat.number}
                </div>
                <div className="mt-3 h-px w-8 bg-white/30" />
                <div className="mt-3 text-[10px] tracking-label uppercase text-white/50">
                  {stat.label}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
