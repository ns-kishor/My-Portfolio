'use client'

import { ElementType, ReactNode } from 'react'
import { useReveal } from '@/hooks/use-reveal'

type RevealProps = {
  children: ReactNode
  as?: ElementType
  className?: string
  delay?: number
  threshold?: number
}

/**
 * Reveal — drop-in wrapper that fades + lifts its children into view
 * on scroll. Pair with the `.reveal` utility class (see globals.css).
 */
export function Reveal({
  children,
  as: Tag = 'div',
  className = '',
  delay = 0,
  threshold,
}: RevealProps) {
  const { ref, visible } = useReveal<HTMLElement>({ threshold })
  return (
    <Tag
      ref={ref as never}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  )
}
