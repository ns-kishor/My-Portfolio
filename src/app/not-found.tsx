import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: '404 — Page Not Found | NS Kishor',
  robots: {
    index: false,
    follow: true,
  },
}

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-6 bg-[#0a0a0c] text-white">
      <div className="max-w-md">
        <span className="text-[11px] tracking-label uppercase text-emerald-400 mb-4 block">
          Error 404 · Page Not Found
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-medium mb-4">
          Lost in Space<span className="text-white/30">.</span>
        </h1>
        <p className="text-white/60 text-sm leading-relaxed mb-8">
          The requested page does not exist or has moved. Return to the official portfolio of NS Kishor.
        </p>
        <div className="flex items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-white text-black text-xs font-semibold tracking-label-sm uppercase px-6 py-3.5 rounded-full hover:bg-white/90 transition-all"
          >
            Return to Home
          </Link>
          <Link
            href="/about"
            className="inline-flex items-center gap-2 text-white/80 hover:text-white text-xs font-medium tracking-label-sm uppercase px-5 py-3.5 rounded-full border border-white/15 hover:border-white/40 transition-all"
          >
            About NS Kishor
          </Link>
        </div>
      </div>
    </div>
  )
}

