import { useEffect, useId, useRef, type ReactNode } from 'react'
import { animate, createScope, createTimeline, stagger } from 'animejs'
import duo from '../../assets/hero-duo.webp'
import { drawScribbles, prepareScribbles, startAmbientBob } from '../../utils/motion'

const TAGLINE = ['Turning ideas into', 'engaging digital', 'experiences.']

/** ID filter/mask untuk bercak. */
type GrainIds = { dots: string; fade: string; title: string }

/**
 * Lapisan bercak: salinan bentuk yang hanya terlihat di titik-titik noise,
 * memudar dari bawah (pekat) ke atas (hilang).
 */
function Grain({ ids, children, opacity = 0.55 }: { ids: GrainIds; children: ReactNode; opacity?: number }) {
  return (
    <g mask={`url(#${ids.fade})`} opacity={opacity} pointerEvents="none" aria-hidden="true">
      <g filter={`url(#${ids.dots})`}>{children}</g>
    </g>
  )
}

/** Jendela mini bergaya editor. x, y = pojok kiri atas, pada kanvas 1672 x 941. */
function Window({
  x, y, w, h, rotate, grain, children,
}: {
  x: number; y: number; w: number; h: number; rotate: number; grain: GrainIds; children: ReactNode
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate} ${w / 2} ${h / 2})`}>
      <g>
        <rect x="7" y="9" width={w} height={h} rx="14" className="fill-forest" />
        <rect width={w} height={h} rx="14" className="fill-ink stroke-ink" strokeWidth="5" />
        <Grain ids={grain}>
          <rect width={w} height={h} rx="14" className="fill-primary" />
        </Grain>
        <rect x="3" y="3" width={w - 6} height="28" rx="11" fill="#2b3a34" />
        <circle cx="20" cy="17" r="6" className="fill-coral" />
        <circle cx="39" cy="17" r="6" className="fill-sun" />
        <circle cx="58" cy="17" r="6" className="fill-primary" />
        {children}
      </g>
    </g>
  )
}

function Plus({ x, y, s, className }: { x: number; y: number; s: number; className: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g data-plus-in style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
        <path data-twinkle className={className} style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
          d="M-6-18H6V-6H18V6H6V18H-6V6H-18V-6H-6Z" />
      </g>
    </g>
  )
}

const CURSOR = 'M0 0 L48 24 L28 30 L42 52 L30 60 L17 37 L3 52 Z'

/** Tombol bergaya stiker di samping hero. */
function Sticker({
  href, label, x, y, rotate, fill, grain, scale = 1, className = '',
}: {
  href: string; label: string; x: number; y: number; rotate: number; fill: string; grain: GrainIds; scale?: number; className?: string
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`} className={className}>
      <a href={href} className="group cursor-pointer outline-none">
        <rect x="6" y="8" width="210" height="68" rx="14" className="fill-ink" />
        <g className="transition-transform group-hover:translate-x-[3px] group-hover:translate-y-[4px] group-active:translate-x-[6px] group-active:translate-y-[8px]">
          <rect width="210" height="68" rx="14" className={`${fill} stroke-ink group-focus-visible:stroke-primary`} strokeWidth="5" />
          <Grain ids={grain} opacity={0.2}>
            <rect x="3" y="3" width="204" height="62" rx="11" className="fill-forest" />
          </Grain>
          <text x="105" y="43" textAnchor="middle" fontSize="23" fontWeight="800" className="fill-ink font-sans select-none">
            {label}
          </text>
        </g>
      </a>
    </g>
  )
}

function ModeBadge({ grain }: { grain: GrainIds }) {
  return (
          <g>
            <rect x="5" y="7" width="164" height="76" rx="12" className="fill-ink" />
            <rect width="164" height="76" rx="12" className="fill-paper stroke-ink" strokeWidth="4" />
            <Grain ids={grain} opacity={0.2}>
              <rect width="164" height="76" rx="12" className="fill-forest" />
            </Grain>
            <text x="82" y="26" textAnchor="middle" fontSize="15" fontWeight="800" className="fill-ink font-sans">
              PORTFOLIO MODE
            </text>
            <rect x="17" y="37" width="130" height="29" rx="14.5" className="fill-paper stroke-ink" strokeWidth="3" />
            <rect x="80" y="40" width="64" height="23" rx="11.5" className="fill-primary" />
            <text x="48" y="57" textAnchor="middle" fontSize="15" fontWeight="800" className="fill-ink font-sans">OFF</text>
            <text x="112" y="57" textAnchor="middle" fontSize="15" fontWeight="800" className="fill-ink font-sans">ON</text>
          </g>
  )
}

function BuildTag({ grain }: { grain: GrainIds }) {
  return (
          <g>
            <rect x="4" y="6" width="116" height="48" rx="10" className="fill-ink" />
            <rect width="116" height="48" rx="10" className="fill-paper stroke-ink" strokeWidth="4" />
            <Grain ids={grain} opacity={0.2}>
              <rect width="116" height="48" rx="10" className="fill-forest" />
            </Grain>
            <text x="58" y="30" textAnchor="middle" fontSize="16" fontWeight="800" className="fill-ink font-sans">
              LET’S BUILD
            </text>
            <path d={CURSOR} transform="translate(100 30) scale(.72) rotate(12)" className="fill-paper stroke-ink"
              strokeWidth="5" strokeLinejoin="round" />
          </g>
  )
}

function StarTile({ grain }: { grain: GrainIds }) {
  return (
          <g>
            <rect x="5" y="7" width="94" height="94" rx="16" className="fill-forest" />
            <rect width="94" height="94" rx="16" className="fill-paper stroke-ink" strokeWidth="5" />
            <Grain ids={grain} opacity={0.25}>
              <rect width="94" height="94" rx="16" className="fill-forest" />
            </Grain>
            <path d="M47 20 Q53 41 74 47 Q53 53 47 74 Q41 53 20 47 Q41 41 47 20Z" className="fill-forest" />
          </g>
  )
}

/** Kartu segitiga dan checklist (hanya di tampilan HP). */
function TriangleCard({ grain }: { grain: GrainIds }) {
  return (
    <g transform="translate(52 632) rotate(-11)">
      <rect x="-5" y="5" width="82" height="112" rx="10" className="fill-primary stroke-ink" strokeWidth="4" />
      <rect width="82" height="112" rx="10" className="fill-ink stroke-ink" strokeWidth="4" />
      <Grain ids={grain}>
        <rect width="82" height="112" rx="10" className="fill-primary" />
      </Grain>
      <path d="M41 30 L66 82 H16 Z" fill="none" className="stroke-primary" strokeWidth="6" strokeLinejoin="round" />
      <circle cx="64" cy="22" r="5" className="fill-primary" />
    </g>
  )
}

function Checklist({ grain }: { grain: GrainIds }) {
  return (
    <g transform="translate(862 726) rotate(-4)">
      <rect x="6" y="4" width="112" height="132" rx="10" className="fill-primary stroke-ink" strokeWidth="4" />
      <rect width="112" height="132" rx="10" className="fill-ink stroke-ink" strokeWidth="4" />
      <Grain ids={grain}>
        <rect width="112" height="132" rx="10" className="fill-primary" />
      </Grain>
      <g fill="none" className="stroke-primary" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
        {[24, 56, 88].map((y) => (
          <g key={y}>
            <path d={`M16 ${y} q6 -8 12 0 t12 0 t12 0`} />
            <rect x="72" y={y - 11} width="21" height="21" rx="4" />
            <path d={`M77 ${y - 2} l6 7 l12 -15`} />
          </g>
        ))}
        <path d="M18 114 q10 -14 16 0 t16 0 t16 0 t18 -4" />
      </g>
    </g>
  )
}

type Cta = { href: string; label: string }

export function HeroArt({
  label,
  primary,
  secondary,
  ready = true,
}: {
  label: string
  primary: Cta
  secondary: Cta
  ready?: boolean
}) {
  const root = useRef<HTMLDivElement>(null)
  const hasPlayed = useRef(false)
  const uid = useId().replace(/:/g, '')
  const grain: GrainIds = { dots: `dots-${uid}`, fade: `fade-${uid}`, title: `title-${uid}` }

  // Stage elements before loader exits (only when JS runs and motion is allowed)
  useEffect(() => {
    const scope = createScope({
      root,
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

      if (!ready && !hasPlayed.current) {
        const el = root.current
        if (!el) return
        const targets = el.querySelectorAll<SVGElement | HTMLElement>(
          '[data-hero-title], [data-hero-duo], [data-hero-float-left], [data-hero-float-right], [data-hero-float-fast], [data-hero-sticker-l], [data-hero-sticker-r], [data-plus-in], [data-hero-spark], [data-hero-shadow]',
        )
        for (const node of targets) {
          node.style.opacity = '0'
        }
        prepareScribbles(el)
      }
    })

    return () => {
      scope.revert()
    }
  }, [ready])

  // Play crisp poster entrance choreography once loading screen lifts
  useEffect(() => {
    if (!ready || hasPlayed.current) return

    const scope = createScope({
      root,
      mediaQueries: { reduceMotion: '(prefers-reduced-motion: reduce)' },
    }).add((self) => {
      if (self?.matches.reduceMotion) {
        const el = root.current
        if (el) {
          for (const node of el.querySelectorAll<SVGElement | HTMLElement>(
            '[data-hero-title], [data-hero-duo], [data-hero-float-left], [data-hero-float-right], [data-hero-float-fast], [data-hero-sticker-l], [data-hero-sticker-r], [data-plus-in], [data-hero-spark], [data-hero-shadow]',
          )) {
            node.style.opacity = ''
          }
        }
        return
      }

      hasPlayed.current = true

      const tl = createTimeline()

      tl.add('[data-hero-title]', {
        opacity: [0, 1],
        translateY: [-42, 0],
        scale: [0.94, 1],
        duration: 920,
        ease: 'outBack(1.25)',
      })

      tl.add(
        '[data-hero-duo]',
        {
          opacity: [0, 1],
          translateY: [48, 0],
          scale: [0.92, 1],
          duration: 1020,
          ease: 'outBack(1.2)',
        },
        220,
      )

      tl.add(
        '[data-hero-float-left]',
        {
          opacity: [0, 1],
          translateX: [-34, 0],
          translateY: [18, 0],
          rotate: [-8, 0],
          duration: 840,
          delay: stagger(130),
          ease: 'outBack(1.3)',
        },
        380,
      )

      tl.add(
        '[data-hero-float-right]',
        {
          opacity: [0, 1],
          translateX: [34, 0],
          translateY: [18, 0],
          rotate: [8, 0],
          duration: 840,
          delay: stagger(130),
          ease: 'outBack(1.3)',
        },
        440,
      )

      tl.add(
        '[data-hero-float-fast]',
        {
          opacity: [0, 1],
          scale: [0.75, 1],
          translateY: [22, 0],
          duration: 760,
          delay: stagger(120),
          ease: 'outBack(1.4)',
        },
        560,
      )

      tl.add(
        '[data-hero-sticker-l]',
        {
          opacity: [0, 1],
          translateY: [28, 0],
          rotate: [-10, 0],
          scale: [0.85, 1],
          duration: 760,
          ease: 'outBack(1.4)',
        },
        680,
      )

      tl.add(
        '[data-hero-sticker-r]',
        {
          opacity: [0, 1],
          translateY: [28, 0],
          rotate: [10, 0],
          scale: [0.85, 1],
          duration: 760,
          ease: 'outBack(1.4)',
        },
        780,
      )

      tl.add(
        '[data-hero-shadow]',
        {
          opacity: [0, 1],
          scale: [0.85, 1],
          duration: 860,
          ease: 'outQuad',
        },
        160,
      )

      tl.add(
        '[data-hero-spark]',
        {
          opacity: [0, 1],
          scale: [0.55, 1],
          duration: 720,
          delay: stagger(140),
          ease: 'outBack(1.4)',
        },
        520,
      )

      tl.add(
        '[data-plus-in]',
        {
          opacity: [0, 1],
          scale: [0.35, 1],
          duration: 680,
          delay: stagger(90),
          ease: 'outBack(1.6)',
        },
        560,
      )

      const el = root.current
      if (el) {
        drawScribbles(el, { delay: 680, duration: 1200 })
        startAmbientBob(el)
      }
    })

    return () => {
      scope.revert()
    }
  }, [ready])

  return (
    <div ref={root}>
      <svg width="0" height="0" aria-hidden="true" className="absolute">
        <defs>
          {/* Noise diubah jadi titik. Naikkan -10 (mis. -9) untuk bercak lebih rapat. */}
          <filter id={grain.dots} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency="0.5" numOctaves="1" seed="7" result="noise" />
            <feColorMatrix in="noise" result="specks" type="matrix"
              values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  18 0 0 0 -10" />
            <feComposite in="SourceGraphic" in2="specks" operator="in" />
          </filter>

          <linearGradient id={`${grain.fade}-g`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0.3" stopColor="black" />
            <stop offset="1" stopColor="white" />
          </linearGradient>
          <mask id={grain.fade} maskContentUnits="objectBoundingBox">
            <rect width="1" height="1" fill={`url(#${grain.fade}-g)`} />
          </mask>

          {/* Khusus judul: bercak hanya di bagian bawah huruf (baseline = 0) */}
          <linearGradient id={`${grain.title}-g`} gradientUnits="userSpaceOnUse" x1="0" y1="-110" x2="0" y2="0">
            <stop offset="0" stopColor="black" />
            <stop offset="1" stopColor="white" />
          </linearGradient>
          <mask id={grain.title} maskUnits="userSpaceOnUse" x="-50" y="-350" width="1400" height="450">
            <rect x="-50" y="-350" width="1400" height="450" fill={`url(#${grain.title}-g)`} />
          </mask>
          {/* Bercak untuk ilustrasi: titik hijau, dipotong mengikuti bentuk gambar */}
          <filter id={`art-${uid}`} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency="0.5" numOctaves="1" seed="3" result="noise" />
            <feColorMatrix in="noise" result="specks" type="matrix"
              values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  18 0 0 0 -10" />
            <feFlood floodColor="#8ee66b" result="color" />
            <feComposite in="color" in2="specks" operator="in" result="dots" />
            <feComposite in="dots" in2="SourceAlpha" operator="in" />
          </filter>
          <linearGradient id={`art-fade-${uid}-g`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0.35" stopColor="black" />
            <stop offset="1" stopColor="white" />
          </linearGradient>
          <mask id={`art-fade-${uid}`} maskContentUnits="objectBoundingBox">
            <rect width="1" height="1" fill={`url(#art-fade-${uid}-g)`} />
          </mask>
        </defs>
      </svg>

      {/* Desktop */}
      <svg viewBox="-20 -10 1712 965" className="hidden h-auto w-full md:block">
        {/* Judul: textLength mengunci lebarnya, jadi posisinya sama di semua layar */}
        <g aria-hidden="true" transform="translate(176 390) rotate(-4.6)">
          <g data-hero-title style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
            <text textLength="1262" lengthAdjust="spacingAndGlyphs" fontSize="300" className="fill-ink font-display">
              JULLTWN.
            </text>
            <g mask={`url(#${grain.title})`} opacity="0.7" pointerEvents="none" className="select-none" aria-hidden="true">
              <g filter={`url(#${grain.dots})`}>
                <text textLength="1262" lengthAdjust="spacingAndGlyphs" fontSize="300" className="fill-primary font-display">
                  JULLTWN.
                </text>
              </g>
            </g>
          </g>
        </g>

        {/* Tagline */}
        <g data-hero-float-right>
          <text className="fill-ink font-sans" fontSize="25" fontWeight="500">
            {TAGLINE.map((line, i) => (
              <tspan key={line} x="1433" y={111 + i * 29}>{line}</tspan>
            ))}
          </text>
          <path data-scribble d="M1438 199 Q1490 186 1544 192 L1466 207 Q1490 202 1520 204" fill="none" pointerEvents="none"
            className="stroke-primary" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        {/* Badge PORTFOLIO MODE */}
        <g transform="translate(42 132) rotate(-11)">
          <g data-hero-float-left style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
            <g data-bob="6" style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
              <ModeBadge grain={grain} />
            </g>
          </g>
        </g>

        {/* Tombol LET'S BUILD + kursor */}
        <g transform="translate(75 479) rotate(-9)">
          <g data-hero-float-fast style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
            <g data-bob="5" style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
              <BuildTag grain={grain} />
            </g>
          </g>
        </g>

        <g data-hero-float-left style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
          <g data-bob="8" style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
            <Window grain={grain} x={266} y={412} w={218} h={162} rotate={8}>
              <path d="M24 116 L56 62 L70 84 L82 70 L108 116 Z" className="fill-primary" />
              <circle cx="80" cy="57" r="8" className="fill-primary" />
              {[58, 78, 98].map((y) => (
                <rect key={y} x="120" y={y} width={y === 98 ? 54 : 74} height="8" rx="4" className="fill-teal" />
              ))}
              <rect x="24" y="130" width="160" height="8" rx="4" className="fill-muted" />
            </Window>
          </g>
        </g>

        <g data-hero-float-fast style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
          <g data-bob="7" style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
            <Window grain={grain} x={338} y={617} w={134} h={98} rotate={-7}>
              <rect x="20" y="45" width="64" height="11" rx="5.5" className="fill-sun" />
              <rect x="20" y="65" width="90" height="7" rx="3.5" className="fill-teal" />
              <rect x="20" y="80" width="58" height="7" rx="3.5" className="fill-muted" />
            </Window>
          </g>
        </g>

        <g data-hero-float-right style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
          <g data-bob="8" style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
            <Window grain={grain} x={1253} y={392} w={226} h={142} rotate={-10}>
              <g fill="none" className="stroke-primary" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round">
                <path d="M84 64 L58 88 L84 112" />
                <path d="M126 58 L104 118" />
                <path d="M144 64 L170 88 L144 112" />
              </g>
            </Window>
          </g>
        </g>

        {/* Stiker bintang */}
        <g transform="translate(1340 575) rotate(8)">
          <g data-hero-float-fast style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
            <g data-bob="6" style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
              <StarTile grain={grain} />
            </g>
          </g>
        </g>

        <g transform="translate(1468 672) rotate(-8)">
          <g data-hero-float-right style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
            <g data-bob="5" style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
              <path d={CURSOR} transform="scale(1.15)" className="fill-lime stroke-ink" strokeWidth="5" strokeLinejoin="round" />
            </g>
          </g>
        </g>

        <Plus x={498} y={411} s={0.85} className="fill-primary" />
        <Plus x={264} y={643} s={1.15} className="fill-lime" />
        <Plus x={288} y={712} s={0.8} className="fill-primary" />
        <Plus x={1516} y={553} s={1.2} className="fill-primary" />

        {/* Garis semangat */}
        <g data-hero-spark style={{ transformBox: 'fill-box', transformOrigin: 'center' }} pointerEvents="none" className="fill-none stroke-sun" transform="translate(-60 -10)" strokeWidth="15" strokeLinecap="round">
          <path data-scribble d="M1196 381 L1225 339" />
          <path data-scribble d="M1217 400 L1254 372" />
          <path data-scribble d="M1223 422 L1244 414" />
        </g>
        <g data-hero-spark style={{ transformBox: 'fill-box', transformOrigin: 'center' }} pointerEvents="none" className="fill-none stroke-primary" transform="translate(50 0)" strokeWidth="9" strokeLinecap="round">
          <path data-scribble d="M860 382 L889 362" />
          <path data-scribble d="M869 383 L893 380" />
          <path data-scribble d="M857 390 L872 403" />
        </g>

        {/* Bayangan keyboard (polos + bercak), lalu karakter di lapisan paling depan */}
        <g data-hero-shadow style={{ transformBox: 'fill-box', transformOrigin: 'center' }} pointerEvents="none">
          <ellipse cx="832" cy="830" rx="590" ry="47" className="fill-lime" opacity="0.3" />
          <g filter={`url(#${grain.dots})`} opacity="0.7">
            <ellipse cx="832" cy="830" rx="590" ry="47" className="fill-primary" opacity="0.3" />
          </g>
        </g>
        <g data-hero-duo style={{ transformBox: 'fill-box', transformOrigin: 'center bottom' }} pointerEvents="none">
          <image href={duo} x="309" y="165" width="1047" height="748" role="img" aria-label={label} pointerEvents="none" />
          <g mask={`url(#art-fade-${uid})`} opacity="0.45" pointerEvents="none" aria-hidden="true">
            <image href={duo} x="309" y="165" width="1047" height="748" filter={`url(#art-${uid})`} />
          </g>
        </g>

        <g data-hero-sticker-l style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
          <Sticker {...primary} grain={grain} x={62} y={760} rotate={-7} fill="fill-primary" />
        </g>
        <g data-hero-sticker-r style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
          <Sticker {...secondary} grain={grain} x={1397} y={750} rotate={7} fill="fill-sun" />
        </g>
      </svg>

      {/* HP: koordinat mengikuti mockup selebar 1024 */}
      <svg viewBox="-24 130 1072 1265" className="block h-auto w-[calc(100%+2rem)] max-w-[560px] sm:mx-auto sm:w-full md:hidden">
        <g aria-hidden="true" transform="translate(72 594) rotate(-3.9)">
          <g data-hero-title style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
            <text textLength="920" lengthAdjust="spacingAndGlyphs" fontSize="236" className="fill-ink font-display">
              JULLTWN.
            </text>
            <g mask={`url(#${grain.title})`} opacity="0.7" pointerEvents="none" className="select-none" aria-hidden="true">
              <g filter={`url(#${grain.dots})`}>
                <text textLength="920" lengthAdjust="spacingAndGlyphs" fontSize="236" className="fill-primary font-display">
                  JULLTWN.
                </text>
              </g>
            </g>
          </g>
        </g>

        <g data-hero-float-right>
          <text className="fill-ink font-sans" fontSize="29" fontWeight="500">
            {TAGLINE.map((line, i) => (
              <tspan key={line} x="745" y={222 + i * 33}>{line}</tspan>
            ))}
          </text>
          <path data-scribble transform="translate(-690 112)" d="M1438 199 Q1490 186 1544 192 L1466 207 Q1490 202 1520 204" fill="none" pointerEvents="none"
            className="stroke-primary" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        <g transform="translate(80 264) rotate(-13) scale(1.3)">
          <g data-hero-float-left style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
            <g data-bob="6" style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
              <ModeBadge grain={grain} />
            </g>
          </g>
        </g>
        <g data-hero-spark style={{ transformBox: 'fill-box', transformOrigin: 'center' }} pointerEvents="none" className="stroke-sun" strokeWidth="11" strokeLinecap="round">
          <path data-scribble d="M320 310 L342 288" />
          <path data-scribble d="M328 326 L358 315" />
          <path data-scribble d="M326 341 L355 346" />
        </g>

        <g data-bob="7" style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
          <TriangleCard grain={grain} />
        </g>
        <g transform="translate(192 620) scale(.7)">
          <g data-hero-float-left style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
            <g data-bob="9" style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
              <Window grain={grain} x={0} y={0} w={218} h={162} rotate={8}>
                <path d="M24 116 L56 62 L70 84 L82 70 L108 116 Z" className="fill-primary" />
                <circle cx="80" cy="57" r="8" className="fill-primary" />
                {[58, 78, 98].map((y) => (
                  <rect key={y} x="120" y={y} width={y === 98 ? 54 : 74} height="8" rx="4" className="fill-primary" />
                ))}
              </Window>
            </g>
          </g>
        </g>
        <g transform="translate(796 602) scale(.68)">
          <g data-hero-float-right style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
            <g data-bob="9" style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
              <Window grain={grain} x={0} y={0} w={226} h={142} rotate={-10}>
                <g fill="none" className="stroke-primary" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M84 64 L58 88 L84 112" />
                  <path d="M126 58 L104 118" />
                  <path d="M144 64 L170 88 L144 112" />
                </g>
              </Window>
            </g>
          </g>
        </g>
        <g data-bob="7" style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
          <Checklist grain={grain} />
        </g>

        <g transform="translate(44 786) rotate(-9) scale(1.1)">
          <g data-hero-float-fast style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
            <g data-bob="6" style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
              <BuildTag grain={grain} />
            </g>
          </g>
        </g>
        <g transform="translate(918 874) rotate(8) scale(.8)">
          <g data-hero-float-fast style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
            <g data-bob="7" style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
              <StarTile grain={grain} />
            </g>
          </g>
        </g>
        <path d={CURSOR} transform="translate(950 978) rotate(-8) scale(.95)" pointerEvents="none" className="fill-lime stroke-ink"
          strokeWidth="5" strokeLinejoin="round" />

        <Plus x={356} y={625} s={0.65} className="fill-primary" />
        <Plus x={729} y={615} s={0.6} className="fill-primary" />
        <Plus x={965} y={693} s={0.7} className="fill-primary" />
        <Plus x={810} y={720} s={0.55} className="fill-primary" />
        <Plus x={246} y={795} s={0.7} className="fill-primary" />
        <Plus x={74} y={927} s={0.8} className="fill-primary" />

        <g data-hero-shadow style={{ transformBox: 'fill-box', transformOrigin: 'center' }} pointerEvents="none">
          <ellipse cx="495" cy="1076" rx="465" ry="42" className="fill-lime" opacity="0.3" />
          <g filter={`url(#${grain.dots})`} opacity="0.7">
            <ellipse cx="495" cy="1076" rx="465" ry="42" className="fill-primary" opacity="0.3" />
          </g>
        </g>
        <g data-hero-duo style={{ transformBox: 'fill-box', transformOrigin: 'center bottom' }} pointerEvents="none">
          <image href={duo} x="52" y="535" width="880" height="560" preserveAspectRatio="xMidYMax meet"
            role="img" aria-label={label} pointerEvents="none" />
        </g>

        <g data-hero-sticker-l style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
          <Sticker {...primary} grain={grain} x={145} y={1210} rotate={-5} scale={1.53} fill="fill-primary" />
        </g>
        <g data-hero-sticker-r style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
          <Sticker {...secondary} grain={grain} x={527} y={1190} rotate={4} scale={1.5} fill="fill-sun" />
        </g>
        <g data-hero-spark style={{ transformBox: 'fill-box', transformOrigin: 'center' }} pointerEvents="none" className="stroke-primary" strokeWidth="11" strokeLinecap="round">
          <path data-scribble d="M832 1180 L849 1156" />
          <path data-scribble d="M851 1196 L880 1176" />
          <path data-scribble d="M862 1215 L889 1209" />
        </g>
      </svg>
    </div>
  )
}