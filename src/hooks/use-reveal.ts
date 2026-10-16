'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * useReveal
 *
 * IntersectionObserver-based reveal hook. Returns a ref to attach to
 * an element with the `reveal` class, plus a boolean for whether it
 * has entered the viewport. When `once` is true (default) the element
 * stays visible after first reveal.
 */
export function useReveal<T extends HTMLElement = HTMLDivElement>(
  options: { once?: boolean; threshold?: number; rootMargin?: string } = {}
) {
  const { once = true, threshold = 0.15, rootMargin = '0px 0px -10% 0px' } =
    options
  const ref = useRef<T | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (typeof IntersectionObserver === 'undefined') {
      // SSR or no IO support — reveal immediately.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true)
            if (once) observer.unobserve(entry.target)
          } else if (!once) {
            setVisible(false)
          }
        })
      },
      { threshold, rootMargin }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [once, threshold, rootMargin])

  return { ref, visible }
}
