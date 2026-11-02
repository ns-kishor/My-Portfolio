'use client'

import { useEffect, useState } from 'react'

interface PreloaderProps {
  onOpen?: () => void
  onFinish?: () => void
}

export function Preloader({ onOpen, onFinish }: PreloaderProps) {
  const [isOpening, setIsOpening] = useState(false)
  const [isFinished, setIsFinished] = useState(false)

  useEffect(() => {
    // Lock body scroll while preloader is running
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    // Step 1: Hold the initial white editorial screen with "KIS [pill] HOR"
    const openTimer = setTimeout(() => {
      setIsOpening(true)
      onOpen?.()
    }, 950)

    // Step 2: Conclude the animation, restore scroll, and unmount
    const finishTimer = setTimeout(() => {
      setIsFinished(true)
      document.body.style.overflow = originalOverflow
      onFinish?.()
    }, 2250)

    return () => {
      clearTimeout(openTimer)
      clearTimeout(finishTimer)
      document.body.style.overflow = originalOverflow
    }
  }, [onOpen, onFinish])

  if (isFinished) {
    return null
  }

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[99999] pointer-events-auto select-none overflow-hidden"
    >
      {/* Left White Door — carries "KIS" */}
      <div
        className="absolute top-0 bottom-0 left-0 w-1/2 bg-white flex items-center justify-end pr-2 sm:pr-3.5 md:pr-5 lg:pr-6 will-change-transform shadow-[4px_0_24px_rgba(0,0,0,0.06)]"
        style={{
          transform: isOpening ? 'translate3d(-103%, 0, 0)' : 'translate3d(0, 0, 0)',
          transition: 'transform 1150ms cubic-bezier(0.76, 0, 0.24, 1)',
        }}
      >
        <span className="font-sans font-black text-5xl sm:text-7xl md:text-8xl lg:text-9xl xl:text-[10.5rem] leading-none tracking-tighter text-black whitespace-nowrap">
          KIS
        </span>
      </div>

      {/* Right White Door — carries "HOR" */}
      <div
        className="absolute top-0 bottom-0 right-0 w-1/2 bg-white flex items-center justify-start pl-2 sm:pl-3.5 md:pl-5 lg:pl-6 will-change-transform shadow-[-4px_0_24px_rgba(0,0,0,0.06)]"
        style={{
          transform: isOpening ? 'translate3d(103%, 0, 0)' : 'translate3d(0, 0, 0)',
          transition: 'transform 1150ms cubic-bezier(0.76, 0, 0.24, 1)',
        }}
      >
        <span className="font-sans font-black text-5xl sm:text-7xl md:text-8xl lg:text-9xl xl:text-[10.5rem] leading-none tracking-tighter text-black whitespace-nowrap">
          HOR
        </span>
      </div>

      {/* Center Pill-shaped Gap & Frame */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center will-change-transform pointer-events-none"
        style={{
          transform: isOpening
            ? 'translate(-50%, -50%) scale(45)'
            : 'translate(-50%, -50%) scale(1)',
          opacity: isOpening ? 0 : 1,
          transition:
            'transform 1200ms cubic-bezier(0.76, 0, 0.24, 1), opacity 700ms ease-in',
        }}
      >
        <div className="relative w-4 sm:w-6 md:w-8 lg:w-9 xl:w-10 h-14 sm:h-20 md:h-24 lg:h-28 xl:h-32 rounded-full bg-[#0a0a0c] border border-black/30 shadow-[0_0_20px_rgba(0,0,0,0.25)] flex items-center justify-center overflow-hidden">
          {/* Subtle luminous beacon inside the pill aperture */}
          <span className="absolute w-2.5 h-2.5 rounded-full bg-white/70 animate-ping" />
          <span className="relative w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.9)]" />
        </div>
      </div>

      {/* Subtle branding footer cue */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[10px] tracking-label uppercase text-black/45 font-medium transition-opacity duration-300 pointer-events-none"
        style={{ opacity: isOpening ? 0 : 1 }}
      >
        <span>Digital Portfolio · Kishor Biswas</span>
      </div>
    </div>
  )
}
