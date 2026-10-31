'use client'

const ITEMS = [
  'UI / UX Design',
  'Frontend Development',
  'React & Next.js',
  'Tailwind CSS',
  'Brand Systems',
  'Micro-Interactions',
  'Responsive Architecture',
  'Prototyping',
  'Design Engineering',
]

/**
 * Marquee — endless horizontal ticker that bridges the hero into the
 * stats section. Duplicated once and translated -50% via the
 * `animate-marquee` keyframe (see globals.css).
 */
export function Marquee() {
  return (
    <div
      aria-hidden
      className="relative border-y border-white/[0.06] bg-black/40 backdrop-blur-sm py-5 overflow-hidden"
    >
      <div className="flex w-max animate-marquee">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center">
            {ITEMS.map((item, i) => (
              <div key={`${dup}-${i}`} className="flex items-center">
                <span className="px-8 font-serif text-xl md:text-2xl text-white/70 italic">
                  {item}
                </span>
                <span className="text-white/30">✦</span>
              </div>
            ))}
          </div>
        ))}
      </div>
      {/* Edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#0a0a0c] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#0a0a0c] to-transparent" />
    </div>
  )
}
