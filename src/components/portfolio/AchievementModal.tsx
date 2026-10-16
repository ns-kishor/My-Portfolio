'use client'

import { useEffect } from 'react'
import { Download } from './icons'
import type { Achievement } from './achievements-data'

type AchievementModalProps = {
  achievement: Achievement | null
  onClose: () => void
}

/**
 * AchievementModal
 *
 * Full-screen overlay that previews the achievement's PDF inline using
 * the browser's native <iframe> PDF viewer. Provides a download button
 * for users who'd rather save the file. Esc-to-close + body scroll lock
 * + click-outside-to-close.
 */
export function AchievementModal({
  achievement,
  onClose,
}: AchievementModalProps) {
  useEffect(() => {
    if (!achievement) return

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [achievement, onClose])

  if (!achievement) return null

  return (
    <div
      className="fixed inset-0 z-[110] flex items-end md:items-center justify-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="achievement-modal-title"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close preview"
        onClick={onClose}
        className="absolute inset-0 bg-black/85 backdrop-blur-md cursor-default"
        style={{ animation: 'fade-in 300ms ease-out' }}
      />

      {/* Panel */}
      <div
        className="relative w-full md:max-w-4xl h-[92vh] md:h-[88vh] bg-[#0c0c0f] border-t md:border border-white/10 md:rounded-2xl shadow-[0_-20px_60px_rgba(0,0,0,0.5)] flex flex-col overflow-hidden"
        style={{ animation: 'slide-up 400ms cubic-bezier(0.16, 1, 0.3, 1)' }}
      >
        {/* Top bar */}
        <div className="shrink-0 flex items-center justify-between gap-4 px-5 md:px-6 py-3.5 bg-[#0c0c0f]/95 backdrop-blur-md border-b border-white/[0.06]">
          <div className="min-w-0 flex items-center gap-3">
            <div className="shrink-0 w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-white/70 font-serif text-sm">
              ✦
            </div>
            <div className="min-w-0">
              <div className="text-[10px] tracking-label-sm uppercase text-white/40">
                {achievement.kind} · {achievement.issuer}
              </div>
              <h2
                id="achievement-modal-title"
                className="font-serif text-base md:text-lg font-medium tracking-display text-white truncate mt-0.5"
              >
                {achievement.title}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={achievement.pdf}
              download
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full border border-white/15 hover:border-white/40 hover:bg-white/5 text-white/70 hover:text-white text-[10px] tracking-label-sm uppercase transition-all"
            >
              <Download size={12} />
              <span className="hidden sm:inline">Download</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="w-9 h-9 rounded-full border border-white/15 hover:border-white/40 hover:bg-white/5 text-white/70 hover:text-white flex items-center justify-center transition-all"
            >
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
              >
                <path d="M6 6L18 18M18 6L6 18" />
              </svg>
            </button>
          </div>
        </div>

        {/* PDF viewer */}
        <div className="flex-1 min-h-0 bg-[#1a1a1e]">
          <iframe
            src={`${achievement.pdf}#toolbar=1&navpanes=0&view=FitH`}
            title={`${achievement.title} — certificate PDF`}
            className="w-full h-full border-0"
          />
        </div>
      </div>

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(40px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  )
}
