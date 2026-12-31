import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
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
    <svg aria-hidden="true" viewBox="-18 -18 36 36" className={`pointer-events-none absolute h-6 w-6 fill-primary ${className}`}>
      <path data-twinkle style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
        d="M-5-17H5V-5H17V5H5V17H-5V5H-17V-5H-5Z" />
    </svg>
  )
}

function Sparks({ className }: { className: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 60" fill="none" strokeWidth="7" strokeLinecap="round"
      className={`pointer-events-none absolute h-14 w-14 ${className}`}>
      <path d="M8 34 L14 8 M22 40 L42 18 M28 52 L54 44" />
    </svg>
  )
}

function CertificateCardVisual({ cert, compact = false }: { cert: CertificateItem; compact?: boolean }) {
  if (cert.image) {
    return (
      <span className="relative block rounded-[12px]">
        <img
          src={cert.image}
          alt={`Sertifikat ${cert.title}`}
          className={`w-full rounded-[12px] border-2 border-ink bg-ink object-cover ${
            compact ? 'aspect-[16/10]' : 'aspect-[16/9.5]'
          }`}
        />
        <Grain color={DARK} opacity={0.12} />
      </span>
    )
  }

  return (
    <div
      className={`relative flex w-full flex-col justify-between overflow-hidden rounded-[12px] border-2 border-ink bg-canvas text-ink ${
        compact ? 'aspect-[16/10] p-4' : 'aspect-[16/9.5] p-6 sm:p-8'
      }`}
    >
      <Grain opacity={0.35} />
      {/* Subtle decorative corner stripe */}
      <div
        aria-hidden="true"
        className="absolute top-0 right-0 h-20 w-20 translate-x-6 -translate-y-6 rotate-45 border-2 border-ink bg-lime"
      />

      <div className="relative flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div
            className={`flex shrink-0 items-center justify-center rounded-full border-2 border-ink bg-sun ${
              compact ? 'h-9 w-9' : 'h-12 w-12'
            }`}
          >
            <ShieldCheck className={compact ? 'h-5 w-5 text-ink' : 'h-6 w-6 text-ink'} strokeWidth={2} />
          </div>
          <div className="text-left">
            <span className="block font-mono text-[11px] font-bold text-muted uppercase">
              {cert.code} · {cert.year}
            </span>
            {!compact ? (
              <span className="block text-xs font-bold text-forest uppercase">Sertifikat Penghargaan</span>
            ) : null}
          </div>
        </div>
      </div>

      <div className="relative my-auto text-left">
        <p
          className={`font-display leading-[1.02] tracking-[-0.01em] text-ink uppercase ${
            compact ? 'line-clamp-2 text-lg' : 'text-[clamp(1.6rem,3.6vw,2.6rem)]'
          }`}
        >
          {cert.title}
        </p>
        {!compact ? (
          <p className="mt-2 font-mono text-xs font-bold text-forest sm:text-sm">Diterbitkan oleh: {cert.issuer}</p>
        ) : null}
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
  /** Path logo resmi perusahaan. Kalau kosong, tampil inisial. */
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
      <path data-twinkle className="fill-primary" style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
        d="M-5-17H5V-5H17V5H5V17H-5V5H-17V-5H-5Z" />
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
    <svg aria-hidden="true" viewBox="20 80 595 495" className="mx-auto block h-auto w-full max-w-[560px]">
      <ellipse cx="343" cy="523" rx="250" ry="34" className="fill-primary" opacity="0.3" />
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

      <g className="stroke-sun" strokeWidth="11" strokeLinecap="round">
        <path d="M494 154 L510 125 M505 165 L531 142 M510 176 L540 166" />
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
    <svg aria-hidden="true" viewBox="575 110 610 295" className="mx-auto block h-auto w-full max-w-[600px]">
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
    <article className={`relative rounded-2xl border-[3px] border-ink bg-paper shadow-[8px_10px_0_#1f6b3a] ${tilt}`}>
      <div className={`relative grid grid-cols-[auto_1fr_auto] items-center gap-3 rounded-t-[13px] border-b-[3px] border-ink px-4 py-3 ${
        job.light ? 'bg-lime/60' : 'bg-forest'
      }`}>
        <Grain color={job.light ? GREEN : DARK} opacity={0.45} />
        <div className="relative flex gap-2" aria-hidden="true">
          <span className="h-4 w-4 rounded-full border-2 border-ink bg-coral" />
          <span className="h-4 w-4 rounded-full border-2 border-ink bg-sun" />
          <span className="h-4 w-4 rounded-full border-2 border-ink bg-primary" />
        </div>
        <span className="relative flex items-center justify-center gap-2 text-sm font-extrabold text-lime uppercase">
          {!job.light && (<><Briefcase className="h-5 w-5" strokeWidth={2.4} /> Pengalaman</>)}
        </span>
        <span className="relative rounded-full border-2 border-ink bg-lime px-4 py-1 text-xs font-extrabold text-ink md:text-sm">
          {job.period}
        </span>
      </div>

      <div className="relative grid gap-4 p-5 sm:grid-cols-[150px_1fr] sm:gap-6 md:p-7">
        <div className="flex h-24 w-24 items-center justify-center rounded-2xl border border-ink/10 bg-paper shadow-sm sm:h-36 sm:w-36">
          {job.logo ? (
            <img src={job.logo} alt={`Logo ${job.company}`} className="max-h-[80%] max-w-[80%] object-contain" />
          ) : (
            <span className="font-display text-4xl text-forest">{initials}</span>
          )}
        </div>
        <div className="min-w-0 sm:border-l-2 sm:border-ink/30 sm:pl-6">
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-xl font-extrabold text-ink md:text-2xl">{job.role}</h3>
            {job.url && (
              <a href={job.url} target="_blank" rel="noreferrer" aria-label={`Buka situs ${job.company}`}
                className="rounded-lg border-2 border-ink p-1.5 text-ink">
                <ExternalLink className="h-5 w-5" />
              </a>
            )}
          </div>
          <p className="mt-1 text-sm text-ink md:text-base">{job.company}</p>
          <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">{job.summary}</p>
        </div>
        <div className="flex flex-wrap gap-3 sm:col-span-2">
          {job.tags.map((tag) => (
            <span key={tag} className="rounded-full border-2 border-ink bg-paper px-4 py-1.5 text-xs font-bold text-ink md:text-sm">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  )
}

export function Experience() {
  const sectionRef = useRef<HTMLElement>(null)
  const certFrameRef = useRef<HTMLDivElement>(null)
  const certCaptionRef = useRef<HTMLDivElement>(null)
  const slideDirRef = useRef<1 | -1>(1)
  const hasMountedCert = useRef(false)
  const dragStateRef = useRef<{ active: boolean; startX: number; dx: number }>({
    active: false,
    startX: 0,
    dx: 0,
  })
  const [certIndex, setCertIndex] = useState(0)

  const total = CERTIFICATES.length
  const activeCert = CERTIFICATES[certIndex]
  const prevIdx = (certIndex - 1 + total) % total
  const nextIdx = (certIndex + 1) % total

  function goToCert(nextIndex: number, dir: 1 | -1) {
    slideDirRef.current = dir
    setCertIndex(nextIndex)
  }

  function handlePointerDown(e: PointerEvent<HTMLDivElement>) {
    if (e.button !== 0 && e.pointerType === 'mouse') return
    dragStateRef.current = { active: true, startX: e.clientX, dx: 0 }
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  function handlePointerMove(e: PointerEvent<HTMLDivElement>) {
    const state = dragStateRef.current
    if (!state.active) return
    const dx = e.clientX - state.startX
    state.dx = dx
    const card = certFrameRef.current
    if (card) {
      card.style.transform = `translate3d(${dx * 0.45}px, 0, 0) rotate(${dx * 0.018}deg)`
    }
  }

  function finishDrag(e: PointerEvent<HTMLDivElement>) {
    const state = dragStateRef.current
    if (!state.active) return
    state.active = false
    const dx = state.dx
    state.dx = 0
    try {
      e.currentTarget.releasePointerCapture(e.pointerId)
    } catch {
      // Ignore if pointer capture already released
    }

    const threshold = 55
    if (Math.abs(dx) >= threshold) {
      if (dx < 0) {
        goToCert(nextIdx, 1)
      } else {
        goToCert(prevIdx, -1)
      }
      return
    }

    const card = certFrameRef.current
    if (card) {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        card.style.transform = ''
        return
      }
      animate(card, {
        translateX: [dx * 0.45, 0],
        rotate: [dx * 0.018, 0],
        duration: 280,
        ease: 'outBack(1.6)',
      })
    }
  }

  // Smooth directional slide animation whenever certificate index changes
  useEffect(() => {
    if (!hasMountedCert.current) {
      hasMountedCert.current = true
      return
    }
    const card = certFrameRef.current
    if (!card) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      card.style.transform = ''
      return
    }
    const dir = slideDirRef.current
    animate(card, {
      opacity: [0.3, 1],
      translateX: [dir * 68, 0],
      rotate: [dir * 2.5, 0],
      scale: [0.96, 1],
      duration: 380,
      ease: 'outBack(1.3)',
    })
    if (certCaptionRef.current) {
      animate(certCaptionRef.current, {
        opacity: [0.35, 1],
        translateY: [10, 0],
        duration: 280,
        ease: 'outQuad',
      })
    }
  }, [certIndex])

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const observers: IntersectionObserver[] = []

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

      const observeOnce = (target: HTMLElement, onEnter: () => void) => {
        const obs = observeOnScreen(target, onEnter)
        if (obs) observers.push(obs)
      }

      // 1a) Experience illustration block
      const artBlock = el.querySelector<HTMLElement>('[data-exp-art-block]')
      if (artBlock) {
        for (const node of artBlock.querySelectorAll<SVGElement | HTMLElement>(
          '[data-exp-duo], [data-exp-badge], [data-exp-bubble]',
        )) {
          node.style.opacity = '0'
        }
        prepareScribbles(artBlock)

        observeOnce(artBlock, () => {
          const tl = createTimeline()
          tl.add(artBlock.querySelectorAll('[data-exp-duo]'), {
            opacity: [0, 1],
            translateY: [38, 0],
            scale: [0.93, 1],
            duration: 560,
            ease: 'outBack(1.3)',
          })
          tl.add(
            artBlock.querySelectorAll('[data-exp-badge]'),
            {
              opacity: [0, 1],
              scale: [0.75, 1],
              rotate: [-10, 0],
              duration: 450,
              delay: stagger(90),
              ease: 'outBack(1.6)',
            },
            180,
          )
          tl.add(
            artBlock.querySelectorAll('[data-exp-bubble]'),
            {
              opacity: [0, 1],
              translateX: [-24, 0],
              scale: [0.75, 1],
              duration: 460,
              ease: 'outBack(1.6)',
            },
            240,
          )
          drawScribbles(artBlock, { delay: 320, duration: 680 })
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
            translateY: [28, 0],
            scale: [0.94, 1],
            duration: 480,
            delay: stagger(85),
            ease: 'outBack(1.3)',
          })
          tl.add(
            copyBlock.querySelectorAll('[data-exp-copy]'),
            {
              opacity: [0, 1],
              translateY: [18, 0],
              duration: 420,
              delay: stagger(75),
              ease: 'outQuad',
            },
            180,
          )
          drawScribbles(copyBlock, { delay: 300, duration: 760 })
        })
      }

      // 2) Job card(s)
      el.querySelectorAll<HTMLElement>('[data-exp-job]').forEach((jobWrap) => {
        jobWrap.style.opacity = '0'
        observeOnce(jobWrap, () => {
          animate(jobWrap, {
            opacity: [0, 1],
            translateY: [32, 0],
            scale: [0.96, 1],
            duration: 560,
            ease: 'outBack(1.25)',
          })
        })
      })

      // 3) Certificates pieces individually triggered when they enter the screen
      const certHeading = el.querySelector<HTMLElement>('[data-cert-heading-block]')
      if (certHeading) {
        certHeading.style.opacity = '0'
        observeOnce(certHeading, () => {
          animate(certHeading, {
            opacity: [0, 1],
            translateY: [26, 0],
            scale: [0.95, 1],
            duration: 500,
            ease: 'outBack(1.3)',
          })
        })
      }

      const certMarquee = el.querySelector<HTMLElement>('[data-cert-marquee]')
      if (certMarquee) {
        certMarquee.style.opacity = '0'
        observeOnce(certMarquee, () => {
          animate(certMarquee, {
            opacity: [0, 1],
            translateX: [-28, 0],
            duration: 500,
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
            translateY: [30, 0],
            scale: [0.95, 1],
            duration: 540,
            ease: 'outBack(1.25)',
          })
        })
      }

      const certCaption = el.querySelector<HTMLElement>('[data-cert-caption-block]')
      if (certCaption) {
        certCaption.style.opacity = '0'
        observeOnce(certCaption, () => {
          animate(certCaption, {
            opacity: [0, 1],
            translateY: [16, 0],
            duration: 420,
            ease: 'outQuad',
          })
        })
      }
    })

    return () => {
      for (const obs of observers) obs.disconnect()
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
      <div className="mx-auto max-w-[1100px] px-5 py-12 md:py-20">
        <div data-exp-top className="grid items-center gap-8 lg:grid-cols-2">
          {/* Di HP ilustrasi ada di bawah teks */}
          <div data-exp-art-block className="order-2 lg:order-none">
            <ExperienceArt />
          </div>

          <div data-exp-copy-block className="text-center lg:text-left">
            <h2 id="experience-heading" className="sr-only">Perjalanan karir saya</h2>
            <ExperienceTitle />
            <p data-exp-copy className="mx-auto mt-3 max-w-[44ch] text-base leading-relaxed text-muted md:text-lg lg:mx-0">
              Dari belajar, membangun, hingga berkolaborasi, berikut adalah beberapa pengalaman yang membentuk
              perjalanan saya hingga sekarang.
            </p>
            <div data-exp-copy className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <Button href="#kontak" variant="alt">
                <FileText className="h-4 w-4" strokeWidth={2.2} />
                {SITE.experience.ctaPrimary}
              </Button>
              <Button href="#kontak" variant="primary">
                {SITE.experience.ctaSecondary}
              </Button>
            </div>
          </div>
        </div>

        <div className="relative mx-auto mt-10 flex max-w-[920px] flex-col gap-6">
          <Sparks className="-top-8 -left-4 -rotate-90 stroke-primary md:-left-14" />
          <Plus className="top-1/3 -left-3 md:-left-12" />
          <Plus className="top-1/2 -right-3 md:-right-12" />
          {JOBS.map((job, i) => (
            <div data-exp-job key={job.company}>
              <JobCard job={job} tilt={i % 2 ? 'rotate-[0.8deg]' : '-rotate-[1.2deg]'} />
            </div>
          ))}
        </div>
      </div>

      {/* Sertifikat: desain tetap, ditambah bintik */}
      <div
        id="sertifikat"
        className="relative scroll-mt-16 overflow-x-clip bg-canvas py-16 md:py-24"
      >

        <div data-cert-heading-block className="relative mx-auto max-w-[1200px] px-6 text-center">
          <h2 className="font-display text-[clamp(2.5rem,6.5vw,4.5rem)] leading-none text-ink uppercase">
            <span className="inline-block -rotate-2">
              <GrainText>Sertifikat &amp; Pencapaian</GrainText>
            </span>
          </h2>
          <p className="mx-auto mt-2 max-w-[56ch] text-sm text-muted">{SITE.experience.certsNote}</p>
        </div>

        {/* Giant scrolling background marquee words */}
        <div aria-hidden="true" className="pointer-events-none relative mt-8 overflow-hidden select-none">
          <div data-cert-marquee>
            <div className="flex w-max animate-marquee-slow items-center gap-12">
            {[
              ...SITE.experience.certsMarquee,
              ...SITE.experience.certsMarquee,
              ...SITE.experience.certsMarquee,
              ...SITE.experience.certsMarquee,
            ].map((word, idx) => (
              <span
                key={`${word}-${idx}`}
                className={`font-display text-[clamp(3rem,8.5vw,7rem)] leading-[0.9] uppercase ${
                  idx % 3 === 1 ? 'text-ink' : 'text-ink/15'
                }`}
              >
                {word}
              </span>
            ))}
            </div>
          </div>
        </div>

        <div className="relative mx-auto -mt-4 max-w-[1280px] px-6 md:-mt-8">
          <div data-cert-stage className="flex items-center justify-center gap-4 pb-3 lg:gap-8">
            {/* Left peek card */}
            <button
              type="button"
              onClick={() => goToCert(prevIdx, -1)}
              aria-label={`Lihat sertifikat sebelumnya: ${CERTIFICATES[prevIdx].title}`}
              className="relative hidden w-[220px] shrink-0 -rotate-3 cursor-pointer overflow-hidden rounded-lg border-2 border-ink bg-forest p-2 opacity-75 shadow-card transition-[transform,opacity] duration-200 hover:opacity-100 lg:block"
            >
              <Grain color={DARK} opacity={0.4} />
              <span className="relative block">
                <CertificateCardVisual cert={CERTIFICATES[prevIdx]} compact />
              </span>
            </button>

            {/* Prev button */}
            <button
              type="button"
              onClick={() => goToCert(prevIdx, -1)}
              aria-label="Sertifikat sebelumnya"
              className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-ink bg-paper text-ink shadow-btn-outline transition-[transform,box-shadow] duration-150"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={2.2} />
            </button>

            {/* Active certificate frame (draggable / swipeable) */}
            <div
              ref={certFrameRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={finishDrag}
              onPointerCancel={finishDrag}
              className="relative w-full max-w-[660px] cursor-grab touch-pan-y select-none overflow-hidden rounded-lg border-2 border-ink bg-forest p-2.5 shadow-panel active:cursor-grabbing md:p-3"
            >
              <Grain color={DARK} opacity={0.45} />
              <div className="relative mb-2 flex items-center justify-between px-1.5">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full border border-ink bg-coral" />
                  <span className="h-2.5 w-2.5 rounded-full border border-ink bg-sun" />
                  <span className="h-2.5 w-2.5 rounded-full border border-ink bg-primary" />
                </div>
                <span className="font-mono text-[11px] text-on-dark/80 tabular-nums">
                  {activeCert.code} · {activeCert.year}
                </span>
              </div>
              <div className="pointer-events-none relative">
                <CertificateCardVisual cert={activeCert} />
              </div>
            </div>

            {/* Next button */}
            <button
              type="button"
              onClick={() => goToCert(nextIdx, 1)}
              aria-label="Sertifikat berikutnya"
              className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-ink bg-paper text-ink shadow-btn-outline transition-[transform,box-shadow] duration-150"
            >
              <ChevronRight className="h-5 w-5" strokeWidth={2.2} />
            </button>

            {/* Right peek card */}
            <button
              type="button"
              onClick={() => goToCert(nextIdx, 1)}
              aria-label={`Lihat sertifikat berikutnya: ${CERTIFICATES[nextIdx].title}`}
              className="relative hidden w-[220px] shrink-0 rotate-3 cursor-pointer overflow-hidden rounded-lg border-2 border-ink bg-forest p-2 opacity-75 shadow-card transition-[transform,opacity] duration-200 hover:opacity-100 lg:block"
            >
              <Grain color={DARK} opacity={0.4} />
              <span className="relative block">
                <CertificateCardVisual cert={CERTIFICATES[nextIdx]} compact />
              </span>
            </button>
          </div>

          {/* Caption + dots */}
          <div data-cert-caption-block className="mx-auto mt-8 flex max-w-2xl flex-col items-center gap-3 text-center">
            <div ref={certCaptionRef} className="flex flex-col items-center gap-3">
              <div className="flex flex-wrap items-center justify-center gap-2">
                <Tag variant={activeCert.badgeColor}>{activeCert.category}</Tag>
                <h3 className="font-sans text-lg font-bold text-ink md:text-xl">{activeCert.title}</h3>
              </div>
              <p className="max-w-[54ch] text-sm text-muted md:text-base">{activeCert.description}</p>
            </div>

            <div className="mt-2 flex items-center gap-2.5" role="tablist" aria-label="Pilih slide sertifikat">
              {CERTIFICATES.map((cert, idx) => (
                <button
                  key={cert.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === certIndex}
                  aria-label={`Tampilkan ${cert.title}`}
                  onClick={() => goToCert(idx, idx > certIndex ? 1 : -1)}
                  className={`h-3 cursor-pointer rounded-full border-2 border-ink transition-[width,background-color] duration-200 ${
                    idx === certIndex ? 'w-8 bg-primary' : 'w-3 bg-paper hover:bg-lime'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}