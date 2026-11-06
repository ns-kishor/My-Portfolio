import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Header } from '@/components/portfolio/Header'
import { Footer } from '@/components/portfolio/Footer'
import { PROFILE_PAGE_SCHEMA } from '@/lib/seo-schema'
import { ACHIEVEMENTS } from '@/components/portfolio/achievements-data'
import { PROJECTS } from '@/components/portfolio/projects-data'
import {
  ArrowUpRight,
  Code,
  Cube,
  Cursor,
  Download,
  Layers,
  Mail,
  MapPin,
  Monitor,
  PenNib,
  Phone,
  Sparkle,
} from '@/components/portfolio/icons'

export const metadata: Metadata = {
  title: 'About NS Kishor (Kishor Biswas) | UI/UX Designer & Creative Professional',
  description:
    'Full professional biography of NS Kishor (Kishor Biswas / কিশোর বিশ্বাস), UI/UX Designer, Frontend Developer, and CDO & Co-Founder of Etarnity Global Innovation based in Khulna, Bangladesh.',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: 'About NS Kishor (Kishor Biswas) | UI/UX Designer & Creative Professional',
    description:
      'Professional biography, credentials, design philosophy, and leadership experience of NS Kishor (Kishor Biswas / কিশোর বিশ্বাস).',
    url: 'https://ns-kishor.me/about',
    type: 'profile',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'NS Kishor (Kishor Biswas) Professional Profile',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About NS Kishor (Kishor Biswas) | UI/UX Designer & Creative Professional',
    description:
      'Professional biography, credentials, and design journey of NS Kishor (Kishor Biswas / কিশোর বিশ্বাস).',
    images: ['/og-image.png'],
  },
}

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(PROFILE_PAGE_SCHEMA),
        }}
      />

      <Header />

      <main className="relative z-10 pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden">
        {/* Ambient background glow */}
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-emerald-500/10 rounded-full blur-[140px] pointer-events-none" />

        <div className="mx-auto max-w-[1200px] px-6 md:px-10">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[11px] tracking-label uppercase text-white/40 mb-8">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span className="text-white/80">About</span>
          </nav>

          {/* Profile Header Block */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center pb-16 md:pb-24 border-b border-white/[0.08]">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-white/15 bg-white/[0.03] text-[11px] font-medium tracking-label-sm uppercase text-emerald-400 mb-6">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Personal Brand &amp; Professional Identity
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-medium tracking-display text-white leading-[1.08]">
                NS Kishor
                <span className="block text-2xl sm:text-3xl md:text-4xl font-light italic text-white/70 mt-2">
                  Kishor Biswas · কিশোর বিশ্বাস
                </span>
              </h1>

              <p className="mt-6 text-lg md:text-xl text-white/85 leading-relaxed font-light">
                UI/UX Designer, Frontend Developer, and CDO &amp; Co-Founder of{' '}
                <a
                  href="https://etarnity.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white underline underline-offset-4 decoration-emerald-400/60 hover:decoration-emerald-400 font-medium"
                >
                  Etarnity Global Innovation (EGI)
                </a>
                , based in Khulna, Bangladesh.
              </p>

              <p className="mt-4 text-white/60 text-[15px] leading-relaxed max-w-2xl">
                I specialize in bridging the gap between intentional, high-aesthetic design systems and production-grade frontend engineering. Known across the industry as <strong>NS Kishor</strong> and natively in Bengali as <strong>কিশোর বিশ্বাস</strong>, my mission is to build digital products that feel natural, intuitive, and unforgettable.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 bg-white text-black text-[11px] font-semibold tracking-label-sm uppercase px-6 py-3.5 rounded-full hover:bg-white/90 transition-all duration-300 shadow-[0_0_25px_rgba(255,255,255,0.15)]"
                >
                  Get In Touch
                  <ArrowUpRight size={14} />
                </a>
                <Link
                  href="/#work"
                  className="inline-flex items-center gap-2 text-white/80 hover:text-white text-[11px] font-medium tracking-label-sm uppercase px-5 py-3.5 rounded-full border border-white/15 hover:border-white/40 hover:bg-white/[0.04] transition-all duration-300"
                >
                  Explore Shipped Work
                  <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4 flex justify-center">
              <div className="relative group">
                <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-emerald-400/20 via-white/10 to-amber-500/20 blur-xl opacity-60 group-hover:opacity-100 transition duration-700 pointer-events-none" />
                <div className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-2xl overflow-hidden border border-white/15 bg-white/[0.02] p-4 flex flex-col items-center justify-center text-center">
                  <Image
                    src="/kishor-biswas-logo.png"
                    alt="NS Kishor (Kishor Biswas) Official Portrait"
                    width={180}
                    height={180}
                    priority
                    className="w-36 h-36 rounded-full object-cover ring-2 ring-emerald-400/40 shadow-2xl"
                  />
                  <div className="mt-4 font-serif text-lg text-white font-medium">Kishor Biswas</div>
                  <div className="text-[11px] tracking-label uppercase text-emerald-400 mt-0.5">NS Kishor · কিশোর বিশ্বাস</div>
                  <div className="text-[10px] text-white/40 mt-1">Khulna Division, Bangladesh</div>
                </div>
              </div>
            </div>
          </div>

          {/* Identity & Fact Sheet for Search & AI Crawlers */}
          <section className="py-14 md:py-18 border-b border-white/[0.08]" aria-labelledby="quick-facts-heading">
            <h2 id="quick-facts-heading" className="text-[11px] tracking-label uppercase text-emerald-400 mb-6 flex items-center gap-2">
              <Sparkle size={14} />
              Identity &amp; Entity Information
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-5 rounded-xl border border-white/[0.08] bg-white/[0.02]">
                <div className="text-[10px] tracking-label uppercase text-white/40">Primary Brand</div>
                <div className="text-base text-white font-medium mt-1">NS Kishor</div>
                <div className="text-xs text-white/50 mt-1">International &amp; Professional Brand</div>
              </div>
              <div className="p-5 rounded-xl border border-white/[0.08] bg-white/[0.02]">
                <div className="text-[10px] tracking-label uppercase text-white/40">Full Legal Name</div>
                <div className="text-base text-white font-medium mt-1">Kishor Biswas</div>
                <div className="text-xs text-white/50 mt-1">Official Name</div>
              </div>
              <div className="p-5 rounded-xl border border-white/[0.08] bg-white/[0.02]">
                <div className="text-[10px] tracking-label uppercase text-white/40">Bengali Name (বাংলা)</div>
                <div className="text-base text-white font-medium mt-1 font-serif">কিশোর বিশ্বাস</div>
                <div className="text-xs text-white/50 mt-1">Native Bengali Identity</div>
              </div>
              <div className="p-5 rounded-xl border border-white/[0.08] bg-white/[0.02]">
                <div className="text-[10px] tracking-label uppercase text-white/40">Executive Leadership</div>
                <div className="text-base text-white font-medium mt-1">CDO &amp; Co-Founder</div>
                <div className="text-xs text-white/50 mt-1">Etarnity Global Innovation (EGI)</div>
              </div>
            </div>
          </section>

          {/* Professional Narrative */}
          <section className="py-14 md:py-20 border-b border-white/[0.08]">
            <div className="max-w-3xl">
              <div className="text-[10px] tracking-label uppercase text-white/40 mb-3">01 · Background</div>
              <h2 className="font-serif text-3xl md:text-4xl text-white font-medium mb-6">
                Bridging Design Elegance with Technical Rigor
              </h2>
              <div className="space-y-5 text-white/70 text-[15px] leading-relaxed">
                <p>
                  As the <strong>Chief Design Officer and Co-Founder of Etarnity Global Innovation (EGI)</strong>, I lead design strategy, product architecture, and user experience systems across diverse commercial platforms. From bespoke consumer e-commerce brands to high-velocity landing pages and web applications, my approach balances empathetic human intuition with measurable business conversion.
                </p>
                <p>
                  My engineering background in modern web technologies — specifically <strong>React, Next.js, TypeScript, and Tailwind CSS</strong> — allows me to design with complete feasibility in mind. Rather than handing off static files that break in development, I author scalable token architectures, robust component systems, and kinetic interaction models that translate into code seamlessly.
                </p>
                <p>
                  Rooted in <strong>Khulna, Bangladesh</strong>, I collaborate with founders, product teams, and businesses worldwide to transform complex digital requirements into clean, frictionless software.
                </p>
              </div>
            </div>
          </section>

          {/* Design & Engineering Capabilities */}
          <section className="py-14 md:py-20 border-b border-white/[0.08]">
            <div className="text-[10px] tracking-label uppercase text-white/40 mb-3">02 · Expertise</div>
            <h2 className="font-serif text-3xl md:text-4xl text-white font-medium mb-8">
              Capabilities &amp; Tech Stack
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-2xl border border-white/[0.08] bg-white/[0.02]">
                <Monitor className="text-emerald-400 mb-4" size={24} />
                <h3 className="text-lg font-medium text-white mb-2">Product &amp; UI/UX Design</h3>
                <p className="text-sm text-white/60 leading-relaxed mb-4">
                  End-to-end interface design, user journey mapping, information architecture, wireframing, and interactive prototyping.
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {['Figma', 'Framer', 'Prototyping', 'Design Systems', 'User Research'].map((t) => (
                    <span key={t} className="px-2.5 py-1 rounded-md text-[11px] bg-white/[0.05] text-white/75 border border-white/10">{t}</span>
                  ))}
                </div>
              </div>

              <div className="p-6 rounded-2xl border border-white/[0.08] bg-white/[0.02]">
                <Code className="text-emerald-400 mb-4" size={24} />
                <h3 className="text-lg font-medium text-white mb-2">Frontend Engineering</h3>
                <p className="text-sm text-white/60 leading-relaxed mb-4">
                  Accessible, performant, mobile-first codebases built with semantic standards, clean component trees, and zero bloat.
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {['React', 'Next.js', 'Tailwind CSS', 'TypeScript', 'HTML5/CSS3'].map((t) => (
                    <span key={t} className="px-2.5 py-1 rounded-md text-[11px] bg-white/[0.05] text-white/75 border border-white/10">{t}</span>
                  ))}
                </div>
              </div>

              <div className="p-6 rounded-2xl border border-white/[0.08] bg-white/[0.02]">
                <Cursor className="text-emerald-400 mb-4" size={24} />
                <h3 className="text-lg font-medium text-white mb-2">Motion &amp; Interaction</h3>
                <p className="text-sm text-white/60 leading-relaxed mb-4">
                  Micro-interactions, state transitions, physics-based scroll animations, and kinetic visual delight that heighten user retention.
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {['Framer Motion', 'Micro-Interactions', 'Scroll Dynamics', 'Kinetic UX'].map((t) => (
                    <span key={t} className="px-2.5 py-1 rounded-md text-[11px] bg-white/[0.05] text-white/75 border border-white/10">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Verified Certifications & Credentials */}
          <section className="py-14 md:py-20 border-b border-white/[0.08]">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <div className="text-[10px] tracking-label uppercase text-white/40 mb-3">03 · Credentials</div>
                <h2 className="font-serif text-3xl md:text-4xl text-white font-medium">
                  Verified Certifications &amp; Recognitions
                </h2>
              </div>
              <span className="text-xs text-white/40">Backed by official verifiable documents</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {ACHIEVEMENTS.map((ach) => (
                <div
                  key={ach.slug}
                  className="p-5 rounded-xl border border-white/[0.08] bg-white/[0.02] flex flex-col justify-between hover:border-white/20 transition-all"
                >
                  <div>
                    <div className="flex items-center justify-between text-[10px] tracking-label uppercase text-emerald-400 mb-2">
                      <span>{ach.issuer}</span>
                      <span className="text-white/40">{ach.year}</span>
                    </div>
                    <h3 className="text-base text-white font-medium">{ach.title}</h3>
                    <p className="text-xs text-white/50 mt-1">{ach.project}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-white/[0.06] flex items-center justify-between">
                    <span className="text-[11px] text-white/40">{ach.kind}</span>
                    <a
                      href={ach.pdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-white/70 hover:text-white inline-flex items-center gap-1 transition-colors"
                    >
                      View PDF
                      <ArrowUpRight size={12} />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Key Shipped Projects */}
          <section className="py-14 md:py-20 border-b border-white/[0.08]">
            <div className="text-[10px] tracking-label uppercase text-white/40 mb-3">04 · Work</div>
            <h2 className="font-serif text-3xl md:text-4xl text-white font-medium mb-8">
              Selected Commercial Case Studies
            </h2>

            <div className="space-y-6">
              {PROJECTS.map((p) => (
                <div key={p.slug} className="p-6 md:p-8 rounded-2xl border border-white/[0.08] bg-white/[0.02] flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-white/20 transition-all">
                  <div className="max-w-2xl">
                    <div className="text-[10px] tracking-label uppercase text-emerald-400 mb-1">{p.category} · {p.year}</div>
                    <h3 className="font-serif text-2xl text-white font-medium">{p.title}</h3>
                    <p className="text-sm text-white/60 mt-2 leading-relaxed">{p.tagline}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {p.tools.slice(0, 5).map((tool) => (
                        <span key={tool} className="text-[10px] tracking-label uppercase px-2.5 py-1 rounded bg-white/[0.04] text-white/70 border border-white/10">{tool}</span>
                      ))}
                    </div>
                  </div>
                  <Link
                    href={`/#work`}
                    className="inline-flex items-center gap-2 self-start md:self-center px-5 py-2.5 rounded-full border border-white/15 bg-white/[0.05] hover:bg-white hover:text-black text-xs font-semibold tracking-label-sm uppercase transition-all duration-300"
                  >
                    View Case Study
                    <ArrowUpRight size={13} />
                  </Link>
                </div>
              ))}
            </div>
          </section>

          {/* Contact & Studio Connection */}
          <section id="contact" className="py-14 md:py-20">
            <div className="p-8 md:p-12 rounded-3xl border border-white/15 bg-gradient-to-br from-white/[0.05] via-white/[0.02] to-transparent relative overflow-hidden">
              <div className="max-w-xl">
                <span className="text-[10px] tracking-label uppercase text-emerald-400">Available For Commissions · Q1 2026</span>
                <h2 className="font-serif text-3xl md:text-4xl text-white font-medium mt-2 mb-4">
                  Let&apos;s Build Something Memorable Together
                </h2>
                <p className="text-white/65 text-sm leading-relaxed mb-6">
                  Whether you are envisioning a ground-up design system, a customer-converting web product, or need design leadership, I welcome thoughtful collaborations.
                </p>

                <div className="space-y-3 mb-8">
                  <div className="flex items-center gap-3 text-sm text-white/80">
                    <Mail size={16} className="text-emerald-400 shrink-0" />
                    <a href="mailto:ns.kishorbiswas@gmail.com" className="hover:text-white underline underline-offset-4 decoration-white/30">
                      ns.kishorbiswas@gmail.com
                    </a>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-white/80">
                    <Phone size={16} className="text-emerald-400 shrink-0" />
                    <a href="tel:+8801402585503" className="hover:text-white">
                      +8801402-585503
                    </a>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-white/80">
                    <MapPin size={16} className="text-emerald-400 shrink-0" />
                    <span>Khulna Division, Khulna, Bangladesh</span>
                  </div>
                </div>

                <a
                  href="https://wa.me/8801918572372"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white text-black text-xs font-semibold tracking-label-sm uppercase px-7 py-3.5 rounded-full hover:bg-white/90 transition-all duration-300 shadow-[0_0_25px_rgba(255,255,255,0.15)]"
                >
                  Message on WhatsApp
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </>
  )
}

