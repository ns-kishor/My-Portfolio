'use client'

import { useEffect, useRef, useState } from 'react'

const TOTAL_FRAMES = 360

type DrawSize = {
  dpr: number
  cssW: number
  cssH: number
}

/**
 * ScrollFrameCanvas
 *
 * A `position: fixed` full-viewport canvas that plays a sequence of
 * pre-rendered frames (the supplied 360-frame animation) in lock-step
 * with the page scroll. The frame index is mapped linearly from the
 * total scrollable distance of the document so that, by the time the
 * user reaches the bottom of the page, the last frame is shown.
 *
 * The canvas sits behind every other section (z-index: 0). A subtle
 * vignette + grain layer is rendered on top of the canvas but below
 * the editorial content, so the frames always read as a background plate.
 */
export function ScrollFrameCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const imagesRef = useRef<HTMLImageElement[]>([])
  const currentFrameRef = useRef<number>(-1)
  const drawSizeRef = useRef<DrawSize>({ dpr: 1, cssW: 0, cssH: 0 })
  const rafRef = useRef<number | null>(null)
  const readyRef = useRef<boolean>(false)

  const [loadedCount, setLoadedCount] = useState(0)
  const [isReady, setIsReady] = useState(false)

  // ---- Drawing ----------------------------------------------------------

  const drawFrame = (index: number) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const img = imagesRef.current[index]
    if (!img || !img.complete || img.naturalWidth === 0) return

    const { dpr, cssW, cssH } = drawSizeRef.current
    if (cssW === 0 || cssH === 0) return

    // object-fit: cover
    const imgRatio = img.naturalWidth / img.naturalHeight
    const canvasRatio = cssW / cssH
    let drawW: number
    let drawH: number
    let drawX: number
    let drawY: number

    if (imgRatio > canvasRatio) {
      drawH = cssH * dpr
      drawW = drawH * imgRatio
      drawX = (cssW * dpr - drawW) / 2
      drawY = 0
    } else {
      drawW = cssW * dpr
      drawH = drawW / imgRatio
      drawX = 0
      drawY = (cssH * dpr - drawH) / 2
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.drawImage(img, drawX, drawY, drawW, drawH)
  }

  const resizeCanvas = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const cssW = window.innerWidth
    const cssH = window.innerHeight

    drawSizeRef.current = { dpr, cssW, cssH }
    canvas.width = Math.floor(cssW * dpr)
    canvas.height = Math.floor(cssH * dpr)
    canvas.style.width = `${cssW}px`
    canvas.style.height = `${cssH}px`

    if (currentFrameRef.current >= 0) {
      drawFrame(currentFrameRef.current)
    }
  }

  // ---- Preload ----------------------------------------------------------

  useEffect(() => {
    let cancelled = false
    const images: HTMLImageElement[] = new Array(TOTAL_FRAMES)
    let loaded = 0

    const onFrameLoad = () => {
      if (cancelled) return
      loaded++
      setLoadedCount(loaded)
      if (loaded === TOTAL_FRAMES) {
        readyRef.current = true
        setIsReady(true)
      } else if (loaded === 1) {
        drawFrame(0)
      }
    }

    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image()
      const frameNum = String(i + 1).padStart(4, '0')
      img.src = `/frames/frame_${frameNum}.jpg`
      img.onload = onFrameLoad
      img.onerror = onFrameLoad
      images[i] = img
    }

    imagesRef.current = images
    return () => {
      cancelled = true
    }
  }, [])

  // ---- Force-ready timer ------------------------------------------------
  // The reel consists of 360 frames and full preloading can take several
  // seconds on slower connections. To keep the initial load snappy, we
  // guarantee the loading overlay disappears after at most 500ms. Frames
  // continue preloading in the background; drawFrame() silently no-ops for
  // any frame that has not finished loading yet, so the scroll experience
  // stays robust even if a few frames are still in flight.
  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (!readyRef.current) {
        readyRef.current = true
        setIsReady(true)
      }
    }, 500)
    return () => window.clearTimeout(timer)
  }, [])

  // ---- Resize -----------------------------------------------------------

  useEffect(() => {
    resizeCanvas()

    let resizeRaf: number | null = null
    const onResize = () => {
      if (resizeRaf !== null) return
      resizeRaf = requestAnimationFrame(() => {
        resizeRaf = null
        resizeCanvas()
      })
    }
    window.addEventListener('resize', onResize, { passive: true })
    return () => {
      window.removeEventListener('resize', onResize)
      if (resizeRaf !== null) cancelAnimationFrame(resizeRaf)
    }
  }, [])

  // ---- Scroll → frame mapping ------------------------------------------

  useEffect(() => {
    if (!isReady) return

    const update = () => {
      rafRef.current = null

      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight
      const scrolled = Math.min(
        Math.max(window.scrollY, 0),
        Math.max(scrollable, 1)
      )
      const progress = scrollable > 0 ? scrolled / scrollable : 0
      const frameIndex = Math.min(
        Math.floor(progress * (TOTAL_FRAMES - 1)),
        TOTAL_FRAMES - 1
      )

      if (frameIndex !== currentFrameRef.current) {
        currentFrameRef.current = frameIndex
        drawFrame(frameIndex)
      }
    }

    const onScroll = () => {
      if (rafRef.current !== null) return
      rafRef.current = requestAnimationFrame(update)
    }

    update()

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current)
    }
  }, [isReady])

  const pct = Math.round((loadedCount / TOTAL_FRAMES) * 100)

  return (
    <div
      aria-hidden
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        backgroundColor: '#000',
      }}
    >
      <canvas
        ref={canvasRef}
        style={{ display: 'block', width: '100%', height: '100%' }}
      />

      {/* Dim + grain overlay so foreground content stays readable.
          The canvas itself isn't darkened — this overlay sits above it
          and below the editorial content (which uses its own z-index). */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse at center, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.75) 100%)',
        }}
      />
      <div
        className="bg-grain"
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.18,
          mixBlendMode: 'overlay',
        }}
      />

      {/* Loading overlay */}
      {!isReady && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '1rem',
            color: '#fff',
            backgroundColor: '#000',
            fontFamily: 'var(--font-sans), system-ui, sans-serif',
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              fontSize: '0.7rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              opacity: 0.6,
            }}
          >
            Loading reel
          </div>
          <div
            style={{
              fontSize: '2.5rem',
              fontWeight: 600,
              fontVariantNumeric: 'tabular-nums',
              fontFamily: 'var(--font-serif), Georgia, serif',
            }}
          >
            {pct}
            <span style={{ fontSize: '1.25rem', opacity: 0.5 }}>%</span>
          </div>
          <div
            style={{
              width: 'min(280px, 60vw)',
              height: '1px',
              backgroundColor: 'rgba(255,255,255,0.15)',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                width: `${pct}%`,
                height: '100%',
                backgroundColor: '#fff',
                transition: 'width 60ms linear',
              }}
            />
          </div>
          <div
            style={{
              fontSize: '0.65rem',
              opacity: 0.4,
              fontVariantNumeric: 'tabular-nums',
              letterSpacing: '0.1em',
            }}
          >
            {String(loadedCount).padStart(3, '0')} / {TOTAL_FRAMES}
          </div>
        </div>
      )}
    </div>
  )
}
