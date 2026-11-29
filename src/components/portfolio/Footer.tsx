'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { Behance, Github, Instagram, LinkedIn, Twitter } from './icons'

const SOCIALS = [
  { icon: Twitter, label: 'Twitter', href: 'https://x.com/Kishor_Biswas19?s=20' },
  { icon: Instagram, label: 'Instagram', href: 'https://www.instagram.com/kishor_biswas19?igsh=MW9wbDk3ajJubWYzZw==' },
  { icon: Github, label: 'Github', href: 'https://github.com/ns-kishor' },
  { icon: LinkedIn, label: 'LinkedIn', href: 'https://www.linkedin.com/in/kishor-biswas-19504b281' },
  { icon: Behance, label: 'Behance', href: 'https://www.behance.net/nskishorbiswas' },
]

export function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] bg-black/60 backdrop-blur-md">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 md:px-10 py-8 md:py-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          {/* Left — copyright */}
          <div className="flex items-center gap-4">
            <Image
              src="/kishor-biswas-logo.png"
              alt="NS Kishor (Kishor Biswas) logo"
              width={32}
              height={32}
              className="h-8 w-8 rounded-full object-cover ring-1 ring-white/15"
            />
            <span className="text-[11px] text-white/40 tracking-label-sm uppercase">
              NS Kishor · Kishor Biswas
            </span>
            <span className="hidden md:inline text-[11px] text-white/30">
              (কিশোর বিশ্বাস)
            </span>
          </div>

          {/* Center — local time */}
          <div className="hidden md:flex items-center gap-3 text-[11px] text-white/40 tracking-label-sm uppercase tabular-nums">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400/60" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400" />
            </span>
            <LocalTime />
            <span>· Khulna, BD</span>
          </div>

          {/* Right — socials */}
          <div className="flex items-center gap-2">
            {SOCIALS.map((s) => {
              const Icon = s.icon
              return (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-white/60 hover:text-black hover:bg-white hover:border-white transition-all duration-300"
                >
                  <Icon size={14} />
                </a>
              )
            })}
          </div>
        </div>

        {/* Bottom strip — colophon */}
        <div className="mt-8 pt-6 border-t border-white/[0.04] flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <div className="text-[11px] tracking-label-sm uppercase text-white/40">
            Designed &amp; Built with care ·{' '}
            <a
              href="https://etarnity.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/80 hover:text-white font-medium underline underline-offset-4 decoration-white/30 hover:decoration-white transition-colors"
            >
              ETARNITY GLOBAL INNOVATION
            </a>
          </div>
          <a
            href="#top"
            className="text-[10px] tracking-label-sm uppercase text-white/40 hover:text-white transition-colors"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  )
}

/**
 * LocalTime — small client component showing the visitor's local time.
 * Updates every second. Renders a stable placeholder on the server to
 * avoid hydration mismatch.
 */
function LocalTime() {
  const [time, setTime] = useState<string>('--:--:--')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const fmt = () =>
      new Date().toLocaleTimeString('en-US', {
        hour12: false,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      })
    setTime(fmt())
    const id = setInterval(() => setTime(fmt()), 1000)
    return () => clearInterval(id)
  }, [])

  if (!mounted) {
    return (
      <span className="tabular-nums">
        --:--:--
      </span>
    )
  }

  return (
    <span className="tabular-nums">
      {time}
    </span>
  )
}
