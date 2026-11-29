'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { ArrowUpRight } from './icons'

const NAV_ITEMS = [
  { label: 'Work', href: '/#work' },
  { label: 'Capabilities', href: '/#capabilities' },
  { label: 'Education', href: '/#education' },
  { label: 'About', href: '/about' },
  { label: 'Awards', href: '/#achievements' },
  { label: 'Contact', href: '/#contact' },
]

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-black/60 backdrop-blur-xl border-b border-white/[0.06]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 h-16 md:h-20 flex items-center justify-between">
        {/* Logo */}
        <a
          href="/#top"
          className="flex items-center gap-3 group"
          aria-label="NS Kishor (Kishor Biswas) — home"
        >
          <Image
            src="/kishor-biswas-logo.png"
            alt="NS Kishor (Kishor Biswas) official logo"
            width={38}
            height={38}
            priority
            className="h-9 w-9 md:h-10 md:w-10 rounded-full object-cover ring-1 ring-white/15 group-hover:ring-white/40 transition-all duration-300"
          />
          <div className="flex flex-col">
            <span className="text-[12px] font-medium tracking-tight text-white group-hover:text-white transition-colors">
              NS Kishor
            </span>
            <span className="text-[10px] tracking-label uppercase text-white/40 hidden sm:block">
              UI/UX &amp; Frontend
            </span>
          </div>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-10">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[11px] tracking-label-sm uppercase text-white/55 hover:text-white transition-colors duration-300 relative group"
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-white transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* CTA + mobile toggle */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-1.5 bg-white text-black text-[11px] font-semibold tracking-label-sm uppercase pl-5 pr-4 py-2.5 rounded-full hover:bg-white/90 hover:gap-2.5 transition-all duration-300"
          >
            Let&apos;s Talk
            <ArrowUpRight size={13} />
          </a>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            className="md:hidden w-10 h-10 inline-flex flex-col items-center justify-center gap-[5px] rounded-full border border-white/15 hover:border-white/40 transition-colors"
          >
            <span
              className={`block h-px w-4 bg-white transition-all duration-300 ${
                open ? 'translate-y-[6px] rotate-45' : ''
              }`}
            />
            <span
              className={`block h-px w-4 bg-white transition-all duration-300 ${
                open ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`block h-px w-4 bg-white transition-all duration-300 ${
                open ? '-translate-y-[6px] -rotate-45' : ''
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 bg-black/80 backdrop-blur-xl ${
          open ? 'max-h-96 border-t border-white/[0.06]' : 'max-h-0'
        }`}
      >
        <nav className="flex flex-col px-6 py-4 gap-1">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="text-sm tracking-label-sm uppercase text-white/70 hover:text-white py-3 border-b border-white/[0.04] last:border-0"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-3 inline-flex items-center justify-center gap-1.5 bg-white text-black text-[11px] font-semibold tracking-label-sm uppercase pl-5 pr-4 py-3 rounded-full"
          >
            Let&apos;s Talk
            <ArrowUpRight size={13} />
          </a>
        </nav>
      </div>
    </header>
  )
}
