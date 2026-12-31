import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
} from 'react'
import { animate, createScope, createTimeline, stagger } from 'animejs'
import { Briefcase, ChevronLeft, ChevronRight, ExternalLink, ShieldCheck, FileText } from 'lucide-react'
import { CERTIFICATES, INTERNSHIP, type CertificateItem } from '../../data/experience'
import {
  drawScribbles,
  observeOnScreen,
  prepareScribbles,
  startAmbientBob,
} from '../../utils/motion'
import { Button } from '../ui/Button'
import { SITE } from '../../data/site'
import duo from '../../assets/experience-duo.webp'
import { Tag } from '../ui/Tag'

/** Tekstur bintik: noise SVG kecil yang diulang sebagai background. */
function noise(r: number, g: number, b: number) {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n' x='0' y='0' width='100%' height='100%' color-interpolation-filters='sRGB'><feTurbulence type='fractalNoise' baseFrequency='.65' numOctaves='1' seed='7' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 ${r} 0 0 0 0 ${g} 0 0 0 0 ${b} 18 0 0 0 -10'/></filter><rect width='160' height='160' filter='url(#n)'/></svg>`
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`
}

const GREEN = noise(0.24, 0.81, 0.37)
const DARK = noise(0.06, 0.12, 0.1)

function fadeMask(mask: string): CSSProperties {
  return { maskImage: mask, WebkitMaskImage: mask }
}

/** Lapisan bintik di atas kotak. Induknya harus `relative`. */
function Grain({ color = GREEN, opacity = 0.5, mask = 'linear-gradient(transparent 30%, black)' }: {
  color?: string; opacity?: number; mask?: string
}) {
  return (
    <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[inherit]"
      style={{ backgroundImage: color, opacity, ...fadeMask(mask) }} />
  )
}

/** Teks dengan bintik di bagian bawah huruf. */
function GrainText({ children }: { children: string }) {
  return (
    <span className="relative inline-block">
      {children}
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 select-none"
        style={{
          color: 'transparent',
          backgroundImage: GREEN,
          backgroundClip: 'text',
          WebkitBackgroundClip: 'text',
          opacity: 0.75,
          ...fadeMask('linear-gradient(transparent 45%, black 90%)'),
        }}>
        {children}
      </span>
    </span>
  )
}

function Plus({ className }: { className: string }) {
  return (
    <span data-plus-in className={`pointer-events-none absolute inline-block h-5 w-5 sm:h-6 sm:w-6 ${className}`}>
      <svg aria-hidden="true" viewBox="-18 -18 36 36" className="h-full w-full fill-primary">
        <path data-twinkle style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
          d="M-5-17H5V-5H17V5H5V17H-5V5H-17V-5H-5Z" />
      </svg>
    </span>
  )
}

function Sparks({ className }: { className: string }) {
  return (
    <svg data-spark aria-hidden="true" viewBox="0 0 60 60" fill="none" strokeWidth="7" strokeLinecap="round"
      className={`pointer-events-none absolute h-10 w-10 sm:h-14 sm:w-14 ${className}`}>
      <path data-scribble d="M8 34 L14 8 M22 40 L42 18 M28 52 L54 44" />
    </svg>
  )
}

function CertificateCardVisual({ cert }: { cert: CertificateItem }) {
  if (cert.image) {
    return (
      <span className="relative block overflow-hidden rounded-[10px] sm:rounded-[12px]">
        <img
          src={cert.image}
          alt={`Sertifikat ${cert.title}`}
          draggable={false}
          className="aspect-[16/10] w-full rounded-[10px] border-2 border-ink bg-ink object-cover select-none sm:rounded-[12px]"
        />
        <Grain color={DARK} opacity={0.12} />
      </span>
    )
  }

  return (
    <div className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-[10px] border-2 border-ink bg-canvas p-5 text-ink sm:rounded-[12px] sm:p-8">
      <Grain opacity={0.35} />
      <div
        aria-hidden="true"
        className="absolute top-0 right-0 h-16 w-16 translate-x-6 -translate-y-6 rotate-45 border-2 border-ink bg-lime sm:h-20 sm:w-20"
      />
      <div className="relative flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-sun sm:h-12 sm:w-12">
            <ShieldCheck className="h-5 w-5 text-ink sm:h-6 sm:w-6" strokeWidth={2} />
          </div>
          <div className="text-left">
            <span className="block font-mono text-[11px] font-bold text-muted uppercase">
              {cert.code} · {cert.year}
            </span>
            <span className="block text-[11px] font-bold text-forest uppercase sm:text-xs">
              Sertifikat Penghargaan
            </span>
          </div>
        </div>
      </div>

      <div className="relative my-auto text-left">
        <p className="font-display text-[clamp(1.35rem,3.6vw,2.6rem)] leading-[1.02] tracking-[-0.01em] text-ink uppercase">
          {cert.title}
        </p>
        <p className="mt-1.5 font-mono text-[11px] font-bold text-forest sm:mt-2 sm:text-sm">
          Diterbitkan oleh: {cert.issuer}
        </p>
      </div>

      <div className="relative flex items-center justify-between border-t-2 border-ink/15 pt-2.5">
        <span className="font-mono text-[11px] font-bold text-muted">{SITE.fullName}</span>
        <span className="rounded-full border-2 border-ink bg-paper px-2.5 py-0.5 font-mono text-[10px] font-bold text-ink uppercase">
          {cert.category}
        </span>
      </div>
    </div>
  )
}

type Job = {
  role: string; company: string; summary: string; period: string; tags: readonly string[]
  logo?: string
  url?: string
  light?: boolean
}

const JOBS: Job[] = [
  {
    role: INTERNSHIP.role,
    company: INTERNSHIP.company,
    summary: INTERNSHIP.summary,
    period: `${INTERNSHIP.year} – ${INTERNSHIP.duration}`,
    tags: INTERNSHIP.stack,
  },
]

function Twinkle({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(.75)`}>
      <g data-plus-in style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
        <path data-twinkle className="fill-primary" style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
          d="M-5-17H5V-5H17V5H5V17H-5V5H-17V-5H-5Z" />
      </g>
    </g>
  )
}

function StarTile({ x, y, rotate }: { x: number; y: number; rotate: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      <rect x="-23" y="-23" width="54" height="56" rx="11" className="fill-forest stroke-ink" strokeWidth="3" />
      <rect x="-28" y="-28" width="54" height="56" rx="11" className="fill-paper stroke-ink" strokeWidth="4" />
      <path d="M-1-15 Q2-3 14 0 Q2 3-1 15 Q-4 3-16 0 Q-4-3-1-15Z" className="fill-ink" />
    </g>
  )
}

function ExperienceArt() {
  return (
    <svg aria-hidden="true" viewBox="20 80 595 495" className="mx-auto block h-auto w-full max-w-[440px] lg:max-w-[560px]">
      <ellipse data-exp-shadow style={{ transformBox: 'fill-box', transformOrigin: 'center' }} cx="343" cy="523" rx="250" ry="34" className="fill-primary" opacity="0.3" />
      <g data-exp-duo style={{ transformBox: 'fill-box', transformOrigin: 'center bottom' }}>
        <image href={duo} x="165" y="109" width="400" height="438" pointerEvents="none" />
      </g>

      <g transform="translate(152 168) rotate(-12)">
        <g data-exp-badge style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
          <g data-bob="6" style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
            <rect x="-90" y="-22" width="190" height="56" rx="12" className="fill-forest stroke-ink" strokeWidth="3" />
            <rect x="-95" y="-28" width="190" height="56" rx="12" className="fill-paper stroke-ink" strokeWidth="4" />
            <text y="8" textAnchor="middle" fontSize="23" fontWeight="800" textLength="158" lengthAdjust="spacingAndGlyphs"
              className="fill-ink font-sans">MY EXPERIENCE</text>
          </g>
        </g>
      </g>
      <path data-scribble d="M96 222 Q160 196 224 190 L112 226" fill="none" className="stroke-primary" strokeWidth="6"
        strokeLinecap="round" strokeLinejoin="round" />

      <g transform="translate(115 303) rotate(-14)">
        <g data-exp-bubble style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
          <g data-bob="8" style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
            <path d="M-57-42 H45 Q57-42 57-30 V30 Q57 42 45 42 H36 L48 60 L14 42 H-45 Q-57 42-57 30 V-30 Q-57-42-45-42Z"
              className="fill-ink stroke-forest" strokeWidth="4" strokeLinejoin="round" />
            <g fill="none" className="stroke-primary" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round">
              <path d="M-17-15 L-31 0 L-17 15 M7-20 L-7 20 M17-15 L31 0 L17 15" />
            </g>
          </g>
        </g>
      </g>
      <g data-exp-badge style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
        <g data-bob="5" style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
          <StarTile x={97} y={463} rotate={8} />
        </g>
      </g>

      <g data-spark style={{ transformBox: 'fill-box', transformOrigin: 'center' }} className="stroke-sun" strokeWidth="11" strokeLinecap="round">
        <path data-scribble d="M494 154 L510 125 M505 165 L531 142 M510 176 L540 166" />
      </g>
      <Twinkle x={486} y={247} />
      <Twinkle x={144} y={408} />
    </svg>
  )
}

function ExperienceTitle() {
  const lines = [
    { y: 250, size: 108, length: 530, text: 'PERJALANAN' },
    { y: 343, size: 108, length: 522, text: 'KARIR SAYA' },
  ]
  return (
    <svg aria-hidden="true" viewBox="575 110 610 295" className="mx-auto block h-auto w-full max-w-[440px] lg:max-w-[600px]">
      {lines.map((t) => (
        <g key={t.text} transform={`translate(612 ${t.y}) rotate(-3.4)`} className="font-display">
          <g data-exp-title style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
            <text fontSize={t.size} textLength={t.length} lengthAdjust="spacingAndGlyphs" className="fill-ink">
              {t.text}
            </text>
            <g mask="url(#exp-fade)" opacity="0.7" pointerEvents="none" className="select-none" aria-hidden="true">
              <g filter="url(#exp-dots)">
                <text fontSize={t.size} textLength={t.length} lengthAdjust="spacingAndGlyphs" className="fill-primary">
                  {t.text}
                </text>
              </g>
            </g>
          </g>
        </g>
      ))}
      <defs>
        <filter id="exp-dots" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.5" numOctaves="1" seed="7" result="noise" />
          <feColorMatrix in="noise" result="specks" type="matrix"
            values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  18 0 0 0 -10" />
          <feComposite in="SourceGraphic" in2="specks" operator="in" />
        </filter>
        <linearGradient id="exp-fade-g" gradientUnits="userSpaceOnUse" x1="0" y1="-60" x2="0" y2="0">
          <stop offset="0" stopColor="black" />
          <stop offset="1" stopColor="white" />
        </linearGradient>
        <mask id="exp-fade" maskUnits="userSpaceOnUse" x="-20" y="-150" width="600" height="200">
          <rect x="-20" y="-150" width="600" height="200" fill="url(#exp-fade-g)" />
        </mask>
      </defs>
      <path data-scribble d="M680 362 C750 345 830 340 892 343 L735 372 C770 362 805 360 838 362" fill="none"
        className="stroke-primary" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function JobCard({ job, tilt }: { job: Job; tilt: string }) {
  const initials = job.company.replace(/^PT\s+/, '').split(' ').slice(0, 2).map((w) => w[0]).join('')
  return (
    <article className={`relative rounded-2xl border-[3px] border-ink bg-paper shadow-[6px_7px_0_#1f6b3a] sm:shadow-[8px_10px_0_#1f6b3a] ${tilt}`}>
      <div className={`relative grid grid-cols-[auto_1fr_auto] items-center gap-2 rounded-t-[13px] border-b-[3px] border-ink px-3 py-2.5 sm:gap-3 sm:px-4 sm:py-3 ${
        job.light ? 'bg-lime/60' : 'bg-forest'
      }`}>
        <Grain color={job.light ? GREEN : DARK} opacity={0.45} />
        <div className="relative flex gap-1.5 sm:gap-2" aria-hidden="true">
          <span className="h-3 w-3 rounded-full border-2 border-ink bg-coral sm:h-4 sm:w-4" />
          <span className="h-3 w-3 rounded-full border-2 border-ink bg-sun sm:h-4 sm:w-4" />
          <span className="h-3 w-3 rounded-full border-2 border-ink bg-primary sm:h-4 sm:w-4" />
        </div>
        <span className="relative flex items-center justify-center gap-1.5 text-xs font-extrabold text-lime uppercase sm:gap-2 sm:text-sm">
          {!job.light && (<><Briefcase className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={2.4} /> Pengalaman</>)}
        </span>
        <span className="relative rounded-full border-2 border-ink bg-lime px-2.5 py-0.5 text-[11px] font-extrabold text-ink whitespace-nowrap sm:px-4 sm:py-1 sm:text-xs md:text-sm">
          {job.period}
        </span>
      </div>

      <div className="relative grid gap-4 p-4 sm:grid-cols-[140px_1fr] sm:gap-6 sm:p-5 md:grid-cols-[150px_1fr] md:p-7">
        <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-ink/10 bg-paper shadow-sm sm:h-32 sm:w-32 md:h-36 md:w-36">
          {job.logo ? (
            <img src={job.logo} alt={`Logo ${job.company}`} className="max-h-[80%] max-w-[80%] object-contain" />
          ) : (
            <span className="font-display text-3xl text-forest sm:text-4xl">{initials}</span>
          )}
        </div>
        <div className="min-w-0 sm:border-l-2 sm:border-ink/30 sm:pl-6">
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-lg font-extrabold text-ink sm:text-xl md:text-2xl">{job.role}</h3>
            {job.url && (
              <a href={job.url} target="_blank" rel="noreferrer" aria-label={`Buka situs ${job.company}`}
                className="rounded-lg border-2 border-ink p-1.5 text-ink">
                <ExternalLink className="h-4 w-4 sm:h-5 sm:w-5" />
              </a>
            )}
          </div>
          <p className="mt-1 text-xs font-medium text-ink sm:text-sm md:text-base">{job.company}</p>
          <p className="mt-2.5 text-sm leading-relaxed text-muted sm:mt-3 md:text-base">{job.summary}</p>
        </div>
        <div className="flex flex-wrap gap-2 sm:col-span-2 sm:gap-3">
          {job.tags.map((tag) => (
            <span key={tag} className="rounded-full border-2 border-ink bg-paper px-3 py-1 text-[11px] font-bold text-ink sm:px-4 sm:py-1.5 sm:text-xs md:text-sm">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  )
}

/**
 * Sentry.io/welcome-style horizontal continuous carousel with:
 * - Dynamic 3-word header (prev faded / active bold / next faded)
 * - Adjacent peeking slides on left & right with infinite wrap
 * - Smooth sliding track + live cursor drag/swipe tracking
 * - Flanking circular arrow buttons + 2-column caption grid + pill dots
 */
function SentryCertCarousel() {
  const count = CERTIFICATES.length
  // Extended track with 1 clone on each end for seamless infinite sliding
  const extended = useMemo(
    () => [CERTIFICATES[count - 1], ...CERTIFICATES, CERTIFICATES[0]],
    [count],
  )
  // trackPos ranges 0..count+1 where 1..count are the real slides
  const [trackPos, setTrackPos] = useState(1)
  const [enableTransition, setEnableTransition] = useState(true)
  const [dragOffsetPx, setDragOffsetPx] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const [slideMetrics, setSlideMetrics] = useState({ width: 640, gap: 28 })

  const viewportRef = useRef<HTMLDivElement>(null)
  const firstSlideRef = useRef<HTMLLIElement>(null)
  const trackRef = useRef<HTMLUListElement>(null)
  const captionRef = useRef<HTMLDivElement>(null)
  const dragRef = useRef({ active: false, startX: 0, dx: 0, moved: false })

  // Real active certificate index 0..count-1
  const activeIdx = ((trackPos - 1) % count + count) % count
  const activeCert = CERTIFICATES[activeIdx]

  const measure = useCallback(() => {
    const slideEl = firstSlideRef.current
    const trackEl = trackRef.current
    if (!slideEl || !trackEl) return
    const width = slideEl.getBoundingClientRect().width
    const gap = parseFloat(getComputedStyle(trackEl).columnGap || getComputedStyle(trackEl).gap || '24') || 24
    setSlideMetrics({ width, gap })
  }, [])

  useEffect(() => {
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [measure])

  // Seamless snap-back after sliding onto cloned edge
  function handleTransitionEnd() {
    if (trackPos === 0) {
      setEnableTransition(false)
      setTrackPos(count)
    } else if (trackPos === count + 1) {
      setEnableTransition(false)
      setTrackPos(1)
    }
  }

  useEffect(() => {
    if (!enableTransition) {
      const id = requestAnimationFrame(() => setEnableTransition(true))
      return () => cancelAnimationFrame(id)
    }
  }, [enableTransition])

  // Subtle caption fade when active slide changes
  useEffect(() => {
    const cap = captionRef.current
    if (!cap) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    animate(cap, {
      opacity: [0.3, 1],
      translateY: [8, 0],
      duration: 420,
      ease: 'outQuad',
    })
  }, [activeIdx])

  function stepNext() {
    setEnableTransition(true)
    setTrackPos((pos) => (pos >= count + 1 ? count + 1 : pos + 1))
  }

  function stepPrev() {
    setEnableTransition(true)
    setTrackPos((pos) => (pos <= 0 ? 0 : pos - 1))
  }

  function jumpTo(realIdx: number) {
    setEnableTransition(true)
    setTrackPos(realIdx + 1)
  }

  function onPointerDown(e: PointerEvent<HTMLUListElement>) {
    if (e.button !== 0 && e.pointerType === 'mouse') return
    dragRef.current = { active: true, startX: e.clientX, dx: 0, moved: false }
    setIsDragging(true)
    setEnableTransition(false)
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  function onPointerMove(e: PointerEvent<HTMLUListElement>) {
    if (!dragRef.current.active) return
    const dx = e.clientX - dragRef.current.startX
    dragRef.current.dx = dx
    if (Math.abs(dx) > 6) dragRef.current.moved = true
    setDragOffsetPx(dx)
  }

  function onPointerEnd(e: PointerEvent<HTMLUListElement>) {
    if (!dragRef.current.active) return
    const { dx } = dragRef.current
    dragRef.current.active = false
    setIsDragging(false)
    setDragOffsetPx(0)
    setEnableTransition(true)
    try {
      e.currentTarget.releasePointerCapture(e.pointerId)
    } catch {
      // Ignore already released capture
    }

    const threshold = Math.max(48, slideMetrics.width * 0.14)
    if (dx <= -threshold) {
      stepNext()
    } else if (dx >= threshold) {
      stepPrev()
    }
  }

  const stride = slideMetrics.width + slideMetrics.gap
  const trackShiftPx = -trackPos * stride + dragOffsetPx

  return (
    <div
      id="sertifikat"
      aria-roledescription="carousel"
      aria-label="Carousel Sertifikat dan Pencapaian"
      className="relative scroll-mt-16 overflow-x-clip bg-canvas py-12 sm:py-16 md:py-24"
    >
      {/* Top heading */}
      <div data-cert-heading-block className="relative mx-auto max-w-[1200px] px-5 text-center sm:px-6">
        <div className="relative mx-auto w-fit max-w-full">
          <Sparks className="-top-7 -left-3 -rotate-90 stroke-primary md:-left-14" />
          <Sparks className="-top-7 -right-3 stroke-sun md:-right-14" />
          <h2 className="font-display text-[clamp(1.75rem,5.5vw,3.25rem)] leading-none text-ink uppercase">
            <span className="inline-block -rotate-1">
              <GrainText>Sertifikat &amp; Pencapaian</GrainText>
            </span>
          </h2>
          <svg aria-hidden="true" viewBox="0 0 440 20" fill="none" preserveAspectRatio="none"
            className="mx-auto mt-2 block h-3 w-3/5 stroke-primary" strokeLinecap="round">
            <path data-scribble d="M6 14 C110 4 300 3 434 12" strokeWidth="9" />
          </svg>
        </div>
        <p className="mx-auto mt-3 max-w-[46ch] text-sm leading-relaxed text-ink md:text-base">
          {SITE.experience.certsNote}
        </p>
      </div>

      {/* Giant scrolling background marquee words (original style like LogoWall) */}
      <div
        data-cert-marquee
        aria-hidden="true"
        className="pointer-events-none relative mt-7 overflow-hidden select-none sm:mt-8"
      >
        <div className="flex w-max animate-marquee-slow items-center gap-8 sm:gap-12">
          {[
            ...SITE.experience.certsMarquee,
            ...SITE.experience.certsMarquee,
            ...SITE.experience.certsMarquee,
            ...SITE.experience.certsMarquee,
          ].map((word, idx) => (
            <span
              key={`${word}-${idx}`}
              className={`font-display text-[clamp(2.6rem,8.5vw,7rem)] leading-[0.9] uppercase ${
                idx % 3 === 1 ? 'text-ink' : 'text-ink/15'
              }`}
            >
              {word}
            </span>
          ))}
        </div>
      </div>

      {/* Full-bleed horizontal sliding track with peeking adjacent slides */}
      <div data-cert-stage ref={viewportRef} className="relative -mt-4 sm:-mt-6 md:-mt-8">
        <div className="relative overflow-hidden py-4">
          <ul
            ref={trackRef}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerEnd}
            onPointerCancel={onPointerEnd}
            onTransitionEnd={handleTransitionEnd}
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') {
                e.preventDefault()
                stepNext()
              } else if (e.key === 'ArrowLeft') {
                e.preventDefault()
                stepPrev()
              }
            }}
            className={`flex touch-pan-y gap-4 select-none focus-visible:outline-none sm:gap-7 ${
              isDragging ? 'cursor-grabbing' : 'cursor-grab'
            }`}
            style={{
              paddingLeft: `calc(50% - ${slideMetrics.width / 2}px)`,
              paddingRight: `calc(50% - ${slideMetrics.width / 2}px)`,
              transform: `translate3d(${trackShiftPx}px, 0, 0)`,
              transition: enableTransition
                ? 'transform 460ms cubic-bezier(0.22, 1, 0.36, 1)'
                : 'none',
            }}
          >
            {extended.map((cert, idx) => {
              const isCurrent = idx === trackPos
              const realIdx = ((idx - 1) % count + count) % count
              const tiltClass = isCurrent
                ? 'rotate-0 scale-100 opacity-100 shadow-panel'
                : idx < trackPos
                  ? '-rotate-2 scale-[0.9] opacity-55 shadow-card hover:opacity-80'
                  : 'rotate-2 scale-[0.9] opacity-55 shadow-card hover:opacity-80'

              return (
                <li
                  key={`${cert.id}-${idx}`}
                  ref={idx === 0 ? firstSlideRef : undefined}
                  aria-roledescription="slide"
                  aria-label={`${realIdx + 1} dari ${count}: ${cert.title}`}
                  aria-hidden={!isCurrent}
                  onClick={() => {
                    if (dragRef.current.moved) return
                    if (!isCurrent) {
                      if (idx < trackPos) stepPrev()
                      else stepNext()
                    }
                  }}
                  className={`w-[82vw] max-w-[680px] shrink-0 sm:w-[70vw] md:w-[62vw] lg:w-[640px] ${
                    !isCurrent ? 'cursor-pointer' : ''
                  }`}
                >
                  <div
                    className={`relative rounded-xl border-[3px] border-ink bg-forest p-2 transition-[transform,opacity,box-shadow] duration-400 ease-out sm:rounded-2xl sm:p-2.5 md:p-3 ${tiltClass}`}
                  >
                    <Grain color={DARK} opacity={0.45} />
                    <div className="relative mb-2 flex items-center justify-between px-1">
                      <div className="flex items-center gap-1.5" aria-hidden="true">
                        <span className="h-2.5 w-2.5 rounded-full border border-ink bg-coral sm:h-3 sm:w-3" />
                        <span className="h-2.5 w-2.5 rounded-full border border-ink bg-sun sm:h-3 sm:w-3" />
                        <span className="h-2.5 w-2.5 rounded-full border border-ink bg-primary sm:h-3 sm:w-3" />
                      </div>
                      <span className="font-mono text-[10px] text-on-dark/80 tabular-nums sm:text-[11px]">
                        {cert.code} · {cert.year}
                      </span>
                    </div>
                    <div className="pointer-events-none relative">
                      <CertificateCardVisual cert={cert} />
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>

          {/* Flanking desktop arrows positioned on edges of the centered active slide */}
          <button
            type="button"
            onClick={stepPrev}
            aria-label="Sertifikat sebelumnya"
            style={{ left: `max(0.75rem, calc(50% - ${slideMetrics.width / 2}px - 1.5rem))` }}
            className="absolute top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-[3px] border-ink bg-paper text-ink shadow-btn-outline transition-[transform,box-shadow] duration-150 sm:inline-flex"
          >
            <ChevronLeft className="h-6 w-6" strokeWidth={2.4} />
          </button>

          <button
            type="button"
            onClick={stepNext}
            aria-label="Sertifikat berikutnya"
            style={{ right: `max(0.75rem, calc(50% - ${slideMetrics.width / 2}px - 1.5rem))` }}
            className="absolute top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-[3px] border-ink bg-paper text-ink shadow-btn-outline transition-[transform,box-shadow] duration-150 sm:inline-flex"
          >
            <ChevronRight className="h-6 w-6" strokeWidth={2.4} />
          </button>
        </div>
      </div>

      {/* Original centered caption + description + dots + mobile arrows */}
      <div data-cert-caption-block className="mx-auto mt-6 max-w-2xl px-5 text-center sm:mt-8 sm:px-6">
        <div ref={captionRef} className="flex flex-col items-center gap-2.5 sm:gap-3">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Tag variant={activeCert.badgeColor}>{activeCert.category}</Tag>
            <h3 className="font-sans text-base font-bold text-ink sm:text-lg md:text-xl">
              {activeCert.title}
            </h3>
          </div>
          <p className="max-w-[54ch] text-xs leading-relaxed text-muted sm:text-sm md:text-base">
            {activeCert.description}
          </p>
        </div>

        {/* Dots + Mobile arrows */}
        <div className="mt-5 flex items-center justify-center gap-4 sm:mt-6">
          <button
            type="button"
            onClick={stepPrev}
            aria-label="Sertifikat sebelumnya"
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-ink bg-paper text-ink shadow-btn-outline transition-[transform,box-shadow] duration-150 sm:hidden"
          >
            <ChevronLeft className="h-5 w-5" strokeWidth={2.2} />
          </button>

          <div className="flex items-center gap-2.5" role="tablist" aria-label="Pilih slide sertifikat">
            {CERTIFICATES.map((cert, idx) => (
              <button
                key={cert.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIdx}
                aria-label={`Tampilkan ${cert.title}`}
                onClick={() => jumpTo(idx)}
                className={`h-3 cursor-pointer rounded-full border-2 border-ink transition-[width,background-color] duration-200 ${
                  idx === activeIdx ? 'w-8 bg-primary' : 'w-3 bg-paper hover:bg-lime'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={stepNext}
            aria-label="Sertifikat berikutnya"
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-ink bg-paper text-ink shadow-btn-outline transition-[transform,box-shadow] duration-150 sm:hidden"
          >
            <ChevronRight className="h-5 w-5" strokeWidth={2.2} />
          </button>
        </div>
      </div>
    </div>
  )
}

export function Experience() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const cleanups: Array<() => void> = []

    const scope = createScope({
      root: sectionRef,
      mediaQueries: { reduceMotion: '(prefers-reduced-motion: reduce)' },
    }).add((self) => {
      if (self?.matches.reduceMotion) return

      animate('[data-twinkle]', {
        scale: [0.7, 1.15],
        rotate: [-8, 8],
        duration: 1100,
        delay: stagger(180),
        ease: 'inOutSine',
        loop: true,
        alternate: true,
      })

      startAmbientBob(el)

      const observeOnce = (target: HTMLElement, onEnter: () => void, triggerRatio?: number) => {
        const stop = observeOnScreen(target, onEnter, { triggerRatio })
        if (stop) cleanups.push(stop)
      }

      // 1a) Experience illustration block
      const artBlock = el.querySelector<HTMLElement>('[data-exp-art-block]')
      if (artBlock) {
        for (const node of artBlock.querySelectorAll<SVGElement | HTMLElement>(
          '[data-exp-shadow], [data-exp-duo], [data-exp-badge], [data-exp-bubble], [data-plus-in], [data-spark]',
        )) {
          node.style.opacity = '0'
        }
        prepareScribbles(artBlock)

        observeOnce(artBlock, () => {
          const tl = createTimeline()
          tl.add(artBlock.querySelectorAll('[data-exp-shadow]'), {
            opacity: [0, 1],
            scale: [0.85, 1],
            duration: 820,
            ease: 'outQuad',
          })
          tl.add(
            artBlock.querySelectorAll('[data-exp-duo]'),
            {
              opacity: [0, 1],
              translateY: [42, 0],
              scale: [0.93, 1],
              duration: 920,
              ease: 'outBack(1.2)',
            },
            100,
          )
          tl.add(
            artBlock.querySelectorAll('[data-exp-badge]'),
            {
              opacity: [0, 1],
              scale: [0.78, 1],
              rotate: [-10, 0],
              duration: 760,
              delay: stagger(150),
              ease: 'outBack(1.35)',
            },
            280,
          )
          tl.add(
            artBlock.querySelectorAll('[data-exp-bubble]'),
            {
              opacity: [0, 1],
              translateX: [-28, 0],
              scale: [0.78, 1],
              duration: 780,
              ease: 'outBack(1.35)',
            },
            380,
          )
          tl.add(
            artBlock.querySelectorAll('[data-spark]'),
            {
              opacity: [0, 1],
              scale: [0.55, 1],
              duration: 700,
              ease: 'outBack(1.4)',
            },
            440,
          )
          tl.add(
            artBlock.querySelectorAll('[data-plus-in]'),
            {
              opacity: [0, 1],
              scale: [0.35, 1],
              duration: 680,
              delay: stagger(110),
              ease: 'outBack(1.6)',
            },
            480,
          )
          drawScribbles(artBlock, { delay: 540, duration: 1100 })
        })
      }

      // 1b) Experience title/copy block
      const copyBlock = el.querySelector<HTMLElement>('[data-exp-copy-block]')
      if (copyBlock) {
        for (const node of copyBlock.querySelectorAll<SVGElement | HTMLElement>(
          '[data-exp-title], [data-exp-copy]',
        )) {
          node.style.opacity = '0'
        }
        prepareScribbles(copyBlock)

        observeOnce(copyBlock, () => {
          const tl = createTimeline()
          tl.add(copyBlock.querySelectorAll('[data-exp-title]'), {
            opacity: [0, 1],
            translateY: [32, 0],
            scale: [0.94, 1],
            duration: 840,
            delay: stagger(150),
            ease: 'outBack(1.2)',
          })
          tl.add(
            copyBlock.querySelectorAll('[data-exp-copy]'),
            {
              opacity: [0, 1],
              translateY: [22, 0],
              duration: 740,
              delay: stagger(130),
              ease: 'outQuad',
            },
            300,
          )
          drawScribbles(copyBlock, { delay: 500, duration: 1200 })
        })
      }

      // 2) Job card(s) + surrounding sparks & plus signs
      const jobsWrap = el.querySelector<HTMLElement>('[data-exp-jobs-wrap]')
      if (jobsWrap) {
        for (const node of jobsWrap.querySelectorAll<SVGElement | HTMLElement>(
          '[data-exp-job], [data-plus-in], [data-spark]',
        )) {
          node.style.opacity = '0'
        }
        prepareScribbles(jobsWrap)

        observeOnce(jobsWrap, () => {
          const tl = createTimeline()
          tl.add(jobsWrap.querySelectorAll('[data-exp-job]'), {
            opacity: [0, 1],
            translateY: [36, 0],
            scale: [0.96, 1],
            duration: 900,
            ease: 'outBack(1.2)',
          })
          tl.add(
            jobsWrap.querySelectorAll('[data-spark]'),
            {
              opacity: [0, 1],
              scale: [0.55, 1],
              duration: 700,
              ease: 'outBack(1.4)',
            },
            300,
          )
          tl.add(
            jobsWrap.querySelectorAll('[data-plus-in]'),
            {
              opacity: [0, 1],
              scale: [0.35, 1],
              duration: 680,
              delay: stagger(110),
              ease: 'outBack(1.6)',
            },
            380,
          )
          drawScribbles(jobsWrap, { delay: 380, duration: 1050 })
        })
      }

      // 3) Certificates pieces triggered as each reaches mid-screen
      const certHeading = el.querySelector<HTMLElement>('[data-cert-heading-block]')
      if (certHeading) {
        const sparks = certHeading.querySelectorAll<SVGElement>('[data-spark]')
        certHeading.style.opacity = '0'
        for (const node of sparks) node.style.opacity = '0'
        prepareScribbles(certHeading)

        observeOnce(certHeading, () => {
          const tl = createTimeline()
          tl.add(certHeading, {
            opacity: [0, 1],
            translateY: [30, 0],
            scale: [0.95, 1],
            duration: 840,
            ease: 'outBack(1.2)',
          })
          tl.add(
            sparks,
            {
              opacity: [0, 1],
              scale: [0.55, 1],
              duration: 720,
              delay: stagger(140),
              ease: 'outBack(1.4)',
            },
            220,
          )
          drawScribbles(certHeading, { delay: 320, duration: 1120 })
        })
      }

      const certMarquee = el.querySelector<HTMLElement>('[data-cert-marquee]')
      if (certMarquee) {
        certMarquee.style.opacity = '0'
        observeOnce(certMarquee, () => {
          animate(certMarquee, {
            opacity: [0, 1],
            translateY: [22, 0],
            duration: 780,
            ease: 'outQuad',
          })
        })
      }

      const certStage = el.querySelector<HTMLElement>('[data-cert-stage]')
      if (certStage) {
        certStage.style.opacity = '0'
        observeOnce(certStage, () => {
          animate(certStage, {
            opacity: [0, 1],
            translateY: [36, 0],
            scale: [0.96, 1],
            duration: 900,
            ease: 'outBack(1.2)',
          })
        })
      }

      const certCaption = el.querySelector<HTMLElement>('[data-cert-caption-block]')
      if (certCaption) {
        certCaption.style.opacity = '0'
        observeOnce(
          certCaption,
          () => {
            animate(certCaption, {
              opacity: [0, 1],
              translateY: [20, 0],
              duration: 720,
              ease: 'outQuad',
            })
          },
          0.74,
        )
      }
    })

    return () => {
      for (const fn of cleanups) fn()
      scope.revert()
    }
  }, [])

  return (
    <section
      id="pengalaman"
      ref={sectionRef}
      aria-labelledby="experience-heading"
      className="overflow-x-clip bg-canvas"
    >
      <div className="mx-auto max-w-[1100px] px-5 py-10 sm:px-6 sm:py-14 md:py-20">
        <div data-exp-top className="grid items-center gap-6 sm:gap-8 lg:grid-cols-2">
          <div data-exp-art-block className="order-2 lg:order-none">
            <ExperienceArt />
          </div>

          <div data-exp-copy-block className="text-center lg:text-left">
            <h2 id="experience-heading" className="sr-only">Perjalanan karir saya</h2>
            <ExperienceTitle />
            <p data-exp-copy className="mx-auto mt-3 max-w-[44ch] text-sm leading-relaxed text-muted sm:text-base md:text-lg lg:mx-0">
              Dari belajar, membangun, hingga berkolaborasi, berikut adalah beberapa pengalaman yang membentuk
              perjalanan saya hingga sekarang.
            </p>
            <div data-exp-copy className="mt-6 flex flex-wrap items-center justify-center gap-2.5 sm:mt-7 sm:gap-3 lg:justify-start">
              <Button href="#kontak" variant="alt" size="sm">
                <FileText className="h-4 w-4" strokeWidth={2.2} />
                {SITE.experience.ctaPrimary}
              </Button>
              <Button href="#kontak" variant="primary" size="sm">
                {SITE.experience.ctaSecondary}
              </Button>
            </div>
          </div>
        </div>

        <div data-exp-jobs-wrap className="relative mx-auto mt-10 flex max-w-[920px] flex-col gap-6 sm:mt-12">
          <Sparks className="-top-6 -left-2 -rotate-90 stroke-primary sm:-top-8 sm:-left-4 md:-left-14" />
          <Plus className="top-1/3 -left-2 md:-left-12" />
          <Plus className="top-1/2 -right-2 md:-right-12" />
          {JOBS.map((job, i) => (
            <div data-exp-job key={job.company}>
              <JobCard job={job} tilt={i % 2 ? 'rotate-[0.6deg] sm:rotate-[0.8deg]' : '-rotate-[0.8deg] sm:-rotate-[1.2deg]'} />
            </div>
          ))}
        </div>
      </div>

      <SentryCertCarousel />
    </section>
  )
}
