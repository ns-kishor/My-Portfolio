'use client'

import { useEffect, useState } from 'react'

export function Preloader() {
  const [isOpening, setIsOpening] = useState(false)
  const [isFinished, setIsFinished] = useState(false)

  useEffect(() => {
    // Force instant scroll to top on initial load so the Hero section is always displayed first
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    }

    // Lock body scroll while preloader is active
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    // Step 1: Hold the initial white editorial screen with "KIS [pill] HOR"
    const openTimer = setTimeout(() => {
      setIsOpening(true)
    }, 1100)

    // Step 2: Complete the animation, restore scroll, and unmount
    const finishTimer = setTimeout(() => {
      setIsFinished(true)
      document.body.style.overflow = originalOverflow
    }, 2400)

    return () => {
      clearTimeout(openTimer)
      clearTimeout(finishTimer)
      document.body.style.overflow = originalOverflow
    }
  }, [])

  if (isFinished) {
    return null
  }

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[99999] pointer-events-auto select-none overflow-hidden"
    >
      {/* Left White Door */}
      <div
        className="absolute top-0 bottom-0 left-0 w-1/2 bg-white will-change-transform z-10"
        style={{
          transform: isOpening ? 'translate3d(-102%, 0, 0)' : 'translate3d(0, 0, 0)',
          transition: 'transform 1150ms cubic-bezier(0.76, 0, 0.24, 1)',
        }}
      />

      {/* Right White Door */}
      <div
        className="absolute top-0 bottom-0 right-0 w-1/2 bg-white will-change-transform z-10"
        style={{
          transform: isOpening ? 'translate3d(102%, 0, 0)' : 'translate3d(0, 0, 0)',
          transition: 'transform 1150ms cubic-bezier(0.76, 0, 0.24, 1)',
        }}
      />

      {/* Typography & Pill Portal Layer — sits on top of the doors */}
      <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none px-4">
        <div className="flex items-center justify-center">
          {/* Left Text: KIS */}
          <div
            className="font-sans font-black tracking-tight text-black text-right whitespace-nowrap will-change-transform"
            style={{
              fontSize: 'clamp(2.75rem, 8.5vw, 9.5rem)',
              lineHeight: 1,
              transform: isOpening ? 'translateX(-120vw)' : 'translateX(0)',
              opacity: isOpening ? 0 : 1,
              transition:
                'transform 1150ms cubic-bezier(0.76, 0, 0.24, 1), opacity 650ms ease-in',
            }}
          >
            KIS
          </div>

          {/* Center Pill Frame & Aperture */}
          <div
            className="mx-2 sm:mx-3.5 md:mx-5 lg:mx-6 flex items-center justify-center will-change-transform shrink-0"
            style={{
              transform: isOpening ? 'scale(55)' : 'scale(1)',
              opacity: isOpening ? 0 : 1,
              transition:
                'transform 1200ms cubic-bezier(0.76, 0, 0.24, 1), opacity 700ms ease-in',
            }}
          >
            <div
              className="rounded-full bg-[#0a0a0c] border border-black/40 shadow-[0_0_20px_rgba(0,0,0,0.18)] flex items-center justify-center overflow-hidden"
              style={{
                width: 'clamp(14px, 2.4vw, 36px)',
                height: 'clamp(44px, 7.8vw, 115px)',
              }}
            >
              <span className="w-1.5 sm:w-2 h-1.5 sm:h-2 rounded-full bg-white shadow-[0_0_10px_#ffffff] animate-ping" />
            </div>
          </div>

          {/* Right Text: HOR */}
          <div
            className="font-sans font-black tracking-tight text-black text-left whitespace-nowrap will-change-transform"
            style={{
              fontSize: 'clamp(2.75rem, 8.5vw, 9.5rem)',
              lineHeight: 1,
              transform: isOpening ? 'translateX(120vw)' : 'translateX(0)',
              opacity: isOpening ? 0 : 1,
              transition:
                'transform 1150ms cubic-bezier(0.76, 0, 0.24, 1), opacity 650ms ease-in',
            }}
          >
            HOR
          </div>
        </div>
      </div>

      {/* Subtle branding footer cue */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 text-[10px] tracking-label uppercase text-black/40 font-medium transition-opacity duration-300 pointer-events-none"
        style={{ opacity: isOpening ? 0 : 1 }}
      >
        <span>Digital Portfolio · Kishor Biswas</span>
      </div>
    </div>
  )
}
