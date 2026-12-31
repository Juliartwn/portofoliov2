import { useEffect, useId, useRef, type ReactNode } from 'react'
import { animate, createScope, createTimeline, stagger, svg  } from 'animejs'
import { Mail } from 'lucide-react'
import monkey from '../../assets/contact-monkey.webp'
import { SITE } from '../../data/site'
import {
  drawScribbles,
  observeOnScreen,
  prepareScribbles,
  startAmbientBob,
} from '../../utils/motion'
import { Button } from '../ui/Button'

const SOCIALS = [
  {
    label: 'GitHub',
    href: 'https://github.com/juliartwn',
    viewBox: '0 0 16 16',
    path: 'M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0016 8c0-4.42-3.58-8-8-8z',
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/julltwn',
    viewBox: '0 0 24 24',
    path: 'M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 2A3.75 3.75 0 0 0 4 7.75v8.5A3.75 3.75 0 0 0 7.75 20h8.5A3.75 3.75 0 0 0 20 16.25v-8.5A3.75 3.75 0 0 0 16.25 4h-8.5Zm4.25 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.25-3.25a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Z',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/',
    viewBox: '0 0 24 24',
    path: 'M2.5 8.5h4.2V22H2.5V8.5ZM4.6 2a2.45 2.45 0 1 1 0 4.9 2.45 2.45 0 0 1 0-4.9ZM9.3 8.5h4v1.85h.06c.56-1 1.92-2.2 3.95-2.2 4.22 0 5 2.78 5 6.4V22h-4.17v-6.62c0-1.58-.03-3.6-2.2-3.6-2.2 0-2.53 1.72-2.53 3.5V22H9.3V8.5Z',
  },
]

const INTRO =
  'Punya ide, proyek, atau sekadar ingin say hi? Langsung aja hubungi gue lewat email atau platform favorit kamu.'

function Plus({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(-10) scale(${s})`}>
      <g data-plus-in style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
        <path data-twinkle className="fill-primary" style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
          d="M-5-17H5V-5H17V5H5V17H-5V5H-17V-5H-5Z" />
      </g>
    </g>
  )
}

type GrainIds = { dots: string; fade: string; halo: string; title: string }

/** Titik-titik noise di atas sebuah bentuk. Dengan fade, pekat di bawah saja. */
function Grain({ ids, children, opacity = 0.3, fade = false }: {
  ids: GrainIds; children: ReactNode; opacity?: number; fade?: boolean
}) {
  return (
    <g mask={fade ? `url(#${ids.fade})` : undefined} opacity={opacity} pointerEvents="none" aria-hidden="true">
      <g filter={`url(#${ids.dots})`}>{children}</g>
    </g>
  )
}



/** Stiker KONTAK + judul. Di HP stiker dan garisnya digeser ke tengah. */
function TitleArt({ ids, mobile = false }: { ids: GrainIds; mobile?: boolean }) {
  const scribble = 'M510 462 C590 440 690 428 757 430 L580 465 C610 457 640 455 665 456'
  const lines = [
    { transform: `translate(${mobile ? 410 : 252} 346) rotate(-6.5)`, size: 128, length: 270, text: 'YUK,' },
    { transform: 'translate(250 459) rotate(-6)', size: 132, length: 590, text: 'NGOBROL!' },
  ]
  return (
    <svg aria-hidden="true" viewBox={mobile ? '200 60 700 450' : '90 95 795 420'}
      className={mobile ? 'mx-auto block h-auto w-full max-w-[480px] lg:hidden' : 'hidden h-auto w-full lg:block'}>
      <g data-spark style={{ transformBox: 'fill-box', transformOrigin: 'center' }} transform={mobile ? 'translate(245 -34)' : undefined} className="stroke-primary" strokeWidth="14" strokeLinecap="round">
        <path data-scribble d="M184 162 L203 201 M144 176 L181 214 M131 229 L178 239" />
      </g>
      <g transform={`translate(${mobile ? 560 : 333} ${mobile ? 140 : 172}) rotate(-9)`}>
        <g data-contact-badge style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
          <g data-bob="5" style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
            <rect x="-90" y="-34" width="190" height="76" rx="16" className="fill-ink" />
            <rect x="-95" y="-39" width="190" height="76" rx="16" className="fill-paper stroke-ink" strokeWidth="5" />
            <Grain ids={ids} fade>
              <rect x="-95" y="-39" width="190" height="76" rx="16" className="fill-forest" />
            </Grain>
            <text y="12" textAnchor="middle" fontSize="35" fontWeight="800" className="fill-ink font-sans">KONTAK</text>
          </g>
        </g>
      </g>
      {lines.map((t) => (
        <g key={t.text} transform={t.transform} className="font-display">
          <g data-contact-title style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
            <text fontSize={t.size} textLength={t.length} lengthAdjust="spacingAndGlyphs" className="fill-ink">
              {t.text}
            </text>
            <g mask={`url(#${ids.title})`} opacity="0.7" pointerEvents="none" className="select-none" aria-hidden="true">
              <g filter={`url(#${ids.dots})`}>
                <text fontSize={t.size} textLength={t.length} lengthAdjust="spacingAndGlyphs" className="fill-primary">
                  {t.text}
                </text>
              </g>
            </g>
          </g>
        </g>
      ))}
      <path data-scribble d={scribble} fill="none" className="stroke-primary" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
      <g filter={`url(#${ids.dots})`} opacity="0.4" pointerEvents="none" aria-hidden="true">
        <path data-scribble d={scribble} fill="none" className="stroke-forest" strokeWidth="11" strokeLinecap="round" />
      </g>
    </svg>
  )
}

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null)
  const uid = useId().replace(/:/g, '')
  const grain: GrainIds = { dots: `dots-${uid}`, fade: `fade-${uid}`, halo: `halo-${uid}`, title: `title-${uid}` }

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

      const copyBlock = el.querySelector<HTMLElement>('[data-contact-left]')
      if (copyBlock) {
        const nodes = copyBlock.querySelectorAll<SVGElement | HTMLElement>(
          '[data-contact-badge], [data-contact-title], [data-contact-copy], [data-spark]',
        )
        for (const node of nodes) node.style.opacity = '0'
        prepareScribbles(copyBlock)

        const stop = observeOnScreen(copyBlock, () => {
          const tl = createTimeline()
          tl.add(copyBlock.querySelectorAll('[data-contact-badge]'), {
            opacity: [0, 1],
            scale: [0.8, 1],
            rotate: [-12, 0],
            duration: 760,
            ease: 'outBack(1.3)',
          })
          tl.add(
            copyBlock.querySelectorAll('[data-contact-title]'),
            {
              opacity: [0, 1],
              translateY: [32, 0],
              scale: [0.94, 1],
              duration: 860,
              delay: stagger(150),
              ease: 'outBack(1.2)',
            },
            140,
          )
          tl.add(
            copyBlock.querySelectorAll('[data-spark]'),
            {
              opacity: [0, 1],
              scale: [0.55, 1],
              duration: 700,
              ease: 'outBack(1.4)',
            },
            280,
          )
          tl.add(
            copyBlock.querySelectorAll('[data-contact-copy]'),
            {
              opacity: [0, 1],
              translateY: [24, 0],
              duration: 740,
              delay: stagger(130),
              ease: 'outQuad',
            },
            340,
          )
          drawScribbles(copyBlock, { delay: 540, duration: 1200 })
        })
        if (stop) cleanups.push(stop)
      }

      const artBlock = el.querySelector<HTMLElement>('[data-contact-right]')
      if (artBlock) {
        const nodes = artBlock.querySelectorAll<SVGElement | HTMLElement>(
          '[data-contact-shadow], [data-contact-monkey], [data-contact-mail], [data-contact-plane], [data-contact-window], [data-contact-cursor], [data-plus-in], [data-spark]',
        )
        for (const node of nodes) node.style.opacity = '0'
        prepareScribbles(artBlock)

        const trail = svg.createDrawable(artBlock.querySelectorAll('[data-contact-trail]'), 0, 0)

        const stop = observeOnScreen(artBlock, () => {
          const tl = createTimeline()
          tl.add(artBlock.querySelectorAll('[data-contact-shadow]'), {
            opacity: [0, 1],
            scale: [0.85, 1],
            duration: 820,
            ease: 'outQuad',
          })
          tl.add(
            artBlock.querySelectorAll('[data-contact-monkey]'),
            {
              opacity: [0, 1],
              translateY: [44, 0],
              scale: [0.92, 1],
              duration: 940,
              ease: 'outBack(1.2)',
            },
            100,
          )
          tl.add(
            artBlock.querySelectorAll('[data-contact-mail]'),
            {
              opacity: [0, 1],
              scale: [0.68, 1],
              translateY: [20, 0],
              rotate: [-12, 0],
              duration: 780,
              ease: 'outBack(1.4)',
            },
            280,
          )
          tl.add(
            artBlock.querySelectorAll('[data-contact-plane]'),
            {
              opacity: [0, 1],
              translateX: [-46, 0],
              translateY: [32, 0],
              rotate: [-12, 0],
              duration: 880,
              ease: 'outBack(1.25)',
            },
            380,
          )
          tl.add(
            artBlock.querySelectorAll('[data-contact-window]'),
            {
              opacity: [0, 1],
              translateX: [32, 0],
              translateY: [16, 0],
              rotate: [10, 0],
              duration: 800,
              ease: 'outBack(1.3)',
            },
            480,
          )
          tl.add(
            artBlock.querySelectorAll('[data-contact-cursor]'),
            {
              opacity: [0, 1],
              scale: [0.6, 1],
              duration: 680,
              ease: 'outBack(1.5)',
            },
            560,
          )
          tl.add(
            artBlock.querySelectorAll('[data-spark]'),
            {
              opacity: [0, 1],
              scale: [0.55, 1],
              duration: 700,
              ease: 'outBack(1.4)',
            },
            420,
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
            520,
          )
          tl.add(
            trail,
            {
              draw: ['0 0', '0 1'],
              duration: 700,
              ease: 'inOutSine',
            },
            760,
          )
          drawScribbles(artBlock, { delay: 440, duration: 1120 })
        })
        if (stop) cleanups.push(stop)
      }
    })

    return () => {
      for (const fn of cleanups) fn()
      scope.revert()
    }
  }, [])

  return (
    <section
      id="kontak"
      ref={sectionRef}
      aria-labelledby="contact-heading"
      className="section-poster relative overflow-x-clip bg-canvas"
    >
      <svg aria-hidden="true" width="0" height="0" className="absolute">
        <defs>
          <filter id={grain.dots} x="-10%" y="-10%" width="120%" height="120%" colorInterpolationFilters="sRGB">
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
          {/* Khusus judul: bercak di bagian bawah huruf (baseline = 0) */}
          <linearGradient id={`${grain.title}-g`} gradientUnits="userSpaceOnUse" x1="0" y1="-80" x2="0" y2="0">
            <stop offset="0" stopColor="black" />
            <stop offset="1" stopColor="white" />
          </linearGradient>
          <mask id={grain.title} maskUnits="userSpaceOnUse" x="-20" y="-220" width="820" height="280">
            <rect x="-20" y="-220" width="820" height="280" fill={`url(#${grain.title}-g)`} />
          </mask>
          <radialGradient id={grain.halo}>
            <stop offset="0.3" style={{ stopColor: '#5fd068', stopOpacity: 0.8 }} />
            <stop offset="1" style={{ stopColor: '#5fd068', stopOpacity: 0 }} />
          </radialGradient>
        </defs>
      </svg>

      <div className="relative mx-auto grid max-w-[1280px] items-center gap-6 px-5 py-8 sm:gap-8 sm:px-6 md:py-16 lg:grid-cols-[73fr_88fr]">
        <div data-contact-left className="min-w-0">
          <h2 id="contact-heading" className="sr-only">Kontak: Yuk, ngobrol!</h2>
          <TitleArt ids={grain} />
          <TitleArt ids={grain} mobile />

          <div className="text-center lg:pl-[18%] lg:text-left">
            <p data-contact-copy className="mx-auto mt-3 max-w-[36ch] text-sm leading-relaxed sm:mt-4 sm:text-base md:text-lg lg:mx-0 lg:text-xl">{INTRO}</p>

            <div data-contact-copy className="mt-6 flex flex-col items-center gap-4 sm:mt-7 sm:flex-row sm:justify-center sm:gap-5 lg:justify-start">
              <span className="relative inline-flex">
                <Button href={`mailto:${SITE.email}`} variant="alt" size="md">
                  <Mail className="h-4.5 w-4.5 sm:h-5 sm:w-5" strokeWidth={2.2} />
                  Kirim email
                </Button>
                <svg aria-hidden="true" className="pointer-events-none absolute inset-1 h-[calc(100%-8px)] w-[calc(100%-8px)]">
                  <Grain ids={grain} fade opacity={0.25}>
                    <rect width="100%" height="100%" rx="10" className="fill-forest" />
                  </Grain>
                </svg>
              </span>
              <span aria-hidden="true" className="hidden h-12 w-0.5 bg-ink sm:block" />
              <ul className="flex gap-2.5 sm:gap-3">
                {SOCIALS.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noreferrer" aria-label={s.label}
                      className="flex h-11 w-11 items-center justify-center rounded-xl border-2 border-ink text-ink transition-transform hover:-translate-y-1 sm:h-13 sm:w-13 sm:rounded-2xl">
                      <svg aria-hidden="true" viewBox={s.viewBox} className="h-5.5 w-5.5 fill-current sm:h-6.5 sm:w-6.5">
                        <path d={s.path} />
                      </svg>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Monyet santai di bean bag */}
        <div data-contact-right>
        <svg viewBox="850 140 925 660" role="img" aria-label="Maskot monyet santai di bean bag sambil main HP"
          className="mx-auto block h-auto w-full max-w-[560px] lg:max-w-none">
          <g data-contact-shadow style={{ transformBox: 'fill-box', transformOrigin: 'center' }} pointerEvents="none">
            <ellipse cx="1275" cy="724" rx="400" ry="46" className="fill-lime" opacity="0.4" />
            <Grain ids={grain} opacity={0.5}>
              <ellipse cx="1275" cy="724" rx="400" ry="46" className="fill-primary" />
            </Grain>
          </g>
          <g data-contact-monkey style={{ transformBox: 'fill-box', transformOrigin: 'center bottom' }}>
            <image href={monkey} x="944" y="293" width="673" height="472" pointerEvents="none" />
          </g>

          {/* Balon email */}
            <g transform="translate(1010 274) rotate(-16)">
              <g data-contact-mail style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
                <g data-bob="7" style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
                  <path d="M-42-48 H42 Q58-48 58-32 V26 Q58 42 42 42 H36 L46 66 L10 42 H-42 Q-58 42-58 26 V-32 Q-58-48-42-48Z"
                    transform="translate(5 7)" className="fill-forest" />
                  <path d="M-42-48 H42 Q58-48 58-32 V26 Q58 42 42 42 H36 L46 66 L10 42 H-42 Q-58 42-58 26 V-32 Q-58-48-42-48Z"
                    className="fill-paper stroke-ink" strokeWidth="5" />
                  <Grain ids={grain} fade>
                    <path d="M-42-48 H42 Q58-48 58-32 V26 Q58 42 42 42 H36 L46 66 L10 42 H-42 Q-58 42-58 26 V-32 Q-58-48-42-48Z" className="fill-forest" />
                  </Grain>
                  <rect x="-28" y="-22" width="56" height="39" rx="5" className="fill-sun stroke-ink" strokeWidth="5" />
                  <path d="M-26-18 L0 2 L26-18" fill="none" className="stroke-ink" strokeWidth="5" />
                </g>
              </g>
            </g>

          {/* Pesawat kertas */}
          <mask id={`trail-${uid}`} maskUnits="userSpaceOnUse" x="1480" y="180" width="150" height="130">
            <path data-contact-trail d="M1497 217 C1570 205 1610 235 1602 265 C1598 285 1588 290 1586 292"
              fill="none" stroke="white" strokeWidth="10" />
          </mask>
          <path d="M1497 217 C1570 205 1610 235 1602 265 C1598 285 1588 290 1586 292" fill="none"
            mask={`url(#trail-${uid})`}
            className="stroke-ink" strokeWidth="3" strokeDasharray="11 10" strokeLinecap="round" />
          <g data-contact-plane style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
            <g data-bob="8" style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
              <path d="M1390 193 L1493 182 L1453 255 L1433 220Z M1433 220 L1493 182" className="fill-lime stroke-ink"
                strokeWidth="6" strokeLinejoin="round" />
              <Grain ids={grain} opacity={0.4}>
                <path d="M1390 193 L1493 182 L1453 255 L1433 220Z" className="fill-forest" />
              </Grain>
            </g>
          </g>

          <g data-spark style={{ transformBox: 'fill-box', transformOrigin: 'center' }} className="stroke-sun" strokeWidth="15" strokeLinecap="round">
            <path data-scribble d="M1315 222 L1299 274 M1352 244 L1324 288 M1371 285 L1333 304" />
          </g>

          {/* Jendela ajakan */}
          <g transform="translate(1596 397) rotate(7)">
            <g data-contact-window style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
              <g data-bob="7" style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
                <rect x="-105" y="-67" width="222" height="146" rx="14" className="fill-forest" />
                <rect x="-111" y="-73" width="222" height="146" rx="14" className="fill-paper stroke-ink" strokeWidth="5" />
                <Grain ids={grain} fade>
                  <rect x="-111" y="-73" width="222" height="146" rx="14" className="fill-forest" />
                </Grain>
                <path d="M-108-38 V-61 Q-108-70-99-70 H99 Q108-70 108-61 V-38Z" className="fill-forest" />
                <circle cx="-89" cy="-54" r="6" className="fill-coral" />
                <circle cx="-69" cy="-54" r="6" className="fill-sun" />
                <circle cx="-49" cy="-54" r="6" className="fill-primary" />
                <g fontSize="31" fontWeight="800" className="fill-ink font-sans">
                  <text x="-84" y="1">Let’s</text>
                  <text x="-84" y="37">connect!</text>
                </g>
              </g>
            </g>
          </g>
          <g data-contact-cursor style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
            <g data-bob="5" style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
              <path d="M1649 461 L1699 488 L1677 494 L1690 514 L1675 522 L1663 501 L1650 515Z"
                className="fill-lime stroke-ink" strokeWidth="5" strokeLinejoin="round" />
            </g>
          </g>

          <Plus x={937} y={447} s={1.1} />
          <Plus x={1634} y={625} s={1.1} />
        </svg>
        </div>
      </div>
    </section>
  )
}