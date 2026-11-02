'use client'

import { useState } from 'react'
import { Preloader } from './Preloader'

export function PortfolioShell({ children }: { children: React.ReactNode }) {
  const [isOpening, setIsOpening] = useState(false)
  const [isDone, setIsDone] = useState(false)

  return (
    <>
      <Preloader
        onOpen={() => setIsOpening(true)}
        onFinish={() => setIsDone(true)}
      />
      <div
        className="min-h-screen will-change-transform"
        style={{
          transform: isDone ? 'none' : isOpening ? 'scale(1)' : 'scale(0.94)',
          opacity: isDone || isOpening ? 1 : 0.85,
          transition: isDone
            ? 'none'
            : 'transform 1200ms cubic-bezier(0.16, 1, 0.3, 1), opacity 800ms ease-out',
        }}
      >
        {children}
      </div>
    </>
  )
}
