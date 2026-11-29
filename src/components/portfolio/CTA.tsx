'use client'

import { ArrowUpRight, Globe, Mail, MapPin, Phone, Sparkle } from './icons'
import { Reveal } from './Reveal'

const CONTACT = [
  { icon: Mail, label: 'Email', value: 'ns.kishorbiswas@gmail.com', href: 'mailto:ns.kishorbiswas@gmail.com' },
  { icon: Phone, label: 'Phone', value: '+8801402-585503', href: 'tel:+8801402585503' },
  { icon: MapPin, label: 'Studio', value: 'Khulna Division, Khulna, Bangladesh', href: 'https://maps.google.com/?q=Khulna,Bangladesh' },
  { icon: Globe, label: 'Website', value: 'ns-kishor.me', href: 'https://ns-kishor.me' },
]

export function CTA() {
  return (
    <section id="contact" className="relative py-16 sm:py-24 md:py-36">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left — big CTA */}
          <div className="lg:col-span-7 relative">
            <Reveal>
              <Sparkle
                size={24}
                className="text-white/60 animate-twinkle mb-8 block"
              />
            </Reveal>
            <Reveal delay={80}>
              <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl font-medium tracking-display text-white leading-[1.02]">
                Let&apos;s create
                <br />
                something
                <br />
                <span className="italic font-light text-white/70">
                  extraordinary
                </span>
                <span className="text-white/30">.</span>
              </h2>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-8 max-w-md text-white/60 text-[15px] leading-relaxed">
                I&apos;m currently booking freelance projects for Q1 2026.
                Whether you have a fully-scoped brief or just the seed of an
                idea, I&apos;d love to hear from you.
              </p>
            </Reveal>
            <Reveal delay={220}>
              <a
                href="https://wa.me/8801918572372"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-10 inline-flex items-center gap-2 bg-white text-black text-[11px] font-semibold tracking-label-sm uppercase pl-7 pr-6 py-4 rounded-full hover:bg-white/90 hover:gap-3 transition-all duration-300 shadow-[0_0_30px_rgba(255,255,255,0.15)]"
              >
                Let&apos;s Work Together
                <ArrowUpRight size={14} />
              </a>
            </Reveal>
          </div>

          {/* Right — contact list */}
          <div className="lg:col-span-5 lg:pl-8">
            <Reveal delay={140}>
              <div className="border-t border-white/[0.08] pt-8">
                <div className="text-[10px] tracking-label uppercase text-white/40 mb-8">
                  Let&apos;s Connect
                </div>

                <div className="space-y-5">
                  {CONTACT.map((item) => {
                    const Icon = item.icon
                    const isExternal = item.href.startsWith('http')
                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        target={isExternal ? '_blank' : undefined}
                        rel={isExternal ? 'noopener noreferrer' : undefined}
                        className="group flex items-center gap-4 py-2.5 px-3 rounded-xl hover:bg-white/[0.04] transition-all"
                      >
                        <div className="w-10 h-10 rounded-full border border-white/15 bg-white/[0.02] flex items-center justify-center text-white/60 group-hover:text-white group-hover:border-white/40 group-hover:bg-white/[0.08] transition-all shrink-0">
                          <Icon size={16} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-[10px] tracking-label-sm uppercase text-white/40">
                            {item.label}
                          </div>
                          <div className="text-[13px] md:text-[14px] text-white/85 group-hover:text-white transition-colors mt-0.5 truncate">
                            {item.value}
                          </div>
                        </div>
                        <ArrowUpRight
                          size={14}
                          className="text-white/30 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                        />
                      </a>
                    )
                  })}
                </div>

                <div className="mt-10 pt-8 border-t border-white/[0.08]">
                  <div className="text-[10px] tracking-label uppercase text-white/40 mb-4">
                    Response Time
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400/70" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                    </span>
                    <span className="text-[13px] text-white/70">
                      Usually replies within 24 hours, Mon–Fri
                    </span>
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
