import { useEffect, useId, useRef, type ReactNode } from 'react'
import { animate, createScope, createTimeline, stagger } from 'animejs'
import duo from '../../assets/about-duo.webp'
import { ABOUT } from '../../data/about'
import {
  drawScribbles,
  observeOnScreen,
  prepareScribbles,
  startAmbientBob,
} from '../../utils/motion'

const FRAME = 'M1124 196 Q1125 180 1141 182 L1498 214 Q1515 216 1513 233 L1482 680 Q1481 694 1466 694 L1088 704 Q1070 704 1072 688 Z'
const SCREEN = 'M1134 193 L1502 226 L1471 682 L1083 692 Z'

/** ID filter/mask untuk bercak. */
type GrainIds = { dots: string; shade: string; fade: string; title: string }

/** Bercak di atas sebuah bentuk, pekat di bawah dan memudar ke atas. */
function Grain({ ids, children, opacity = 0.55 }: { ids: GrainIds; children: ReactNode; opacity?: number }) {
  return (
    <g mask={`url(#${ids.fade})`} opacity={opacity} pointerEvents="none" aria-hidden="true">
      <g filter={`url(#${ids.dots})`}>{children}</g>
    </g>
  )
}

function Plus({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(-10)`}>
      <g data-plus-in style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
        <path data-twinkle className="fill-primary" style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
          d="M-5-17H5V-5H17V5H5V17H-5V5H-17V-5H-5Z" />
      </g>
    </g>
  )
}

export function About() {
  const root = useRef<HTMLElement>(null)
  const uid = useId().replace(/:/g, '')
  const grain: GrainIds = {
    dots: `dots-${uid}`,
    shade: `shade-${uid}`,
    fade: `fade-${uid}`,
    title: `title-${uid}`,
  }

  useEffect(() => {
    const el = root.current
    if (!el) return
    const cleanups: Array<() => void> = []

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

      startAmbientBob(el)

      const artGroup = el.querySelector<HTMLElement>('[data-about-art-block]')
      if (artGroup) {
        const nodes = artGroup.querySelectorAll<SVGElement | HTMLElement>(
          '[data-about-frame], [data-about-art], [data-about-badge-l], [data-about-badge-r], [data-plus-in], [data-spark]',
        )
        for (const node of nodes) node.style.opacity = '0'
        prepareScribbles(artGroup)

        const stop = observeOnScreen(artGroup, () => {
          const tl = createTimeline()
          tl.add(artGroup.querySelectorAll('[data-about-frame]'), {
            opacity: [0, 1],
            translateY: [34, 0],
            scale: [0.92, 1],
            duration: 880,
            ease: 'outBack(1.2)',
          })
          tl.add(
            artGroup.querySelectorAll('[data-about-art]'),
            {
              opacity: [0, 1],
              translateY: [44, 0],
              scale: [0.94, 1],
              duration: 920,
              ease: 'outBack(1.2)',
            },
            160,
          )
          tl.add(
            artGroup.querySelectorAll('[data-about-badge-l]'),
            {
              opacity: [0, 1],
              translateX: [-28, 0],
              translateY: [16, 0],
              rotate: [-10, 0],
              duration: 780,
              ease: 'outBack(1.3)',
            },
            320,
          )
          tl.add(
            artGroup.querySelectorAll('[data-about-badge-r]'),
            {
              opacity: [0, 1],
              translateX: [28, 0],
              translateY: [16, 0],
              rotate: [10, 0],
              duration: 780,
              delay: stagger(140),
              ease: 'outBack(1.3)',
            },
            380,
          )
          tl.add(
            artGroup.querySelectorAll('[data-spark]'),
            {
              opacity: [0, 1],
              scale: [0.55, 1],
              duration: 700,
              ease: 'outBack(1.4)',
            },
            440,
          )
          tl.add(
            artGroup.querySelectorAll('[data-plus-in]'),
            {
              opacity: [0, 1],
              scale: [0.35, 1],
              duration: 680,
              delay: stagger(110),
              ease: 'outBack(1.6)',
            },
            480,
          )
          drawScribbles(artGroup, { delay: 560, duration: 1120 })
        })
        if (stop) cleanups.push(stop)
      }

      const copyGroup = el.querySelector<HTMLElement>('[data-about-copy-block]')
      if (copyGroup) {
        const nodes = copyGroup.querySelectorAll<SVGElement | HTMLElement>(
          '[data-about-title], [data-about-badge-l], [data-about-copy], [data-plus-in], [data-spark], [data-about-cursor]',
        )
        for (const node of nodes) node.style.opacity = '0'
        prepareScribbles(copyGroup)

        const stop = observeOnScreen(copyGroup, () => {
          const tl = createTimeline()
          tl.add(copyGroup.querySelectorAll('[data-about-badge-l]'), {
            opacity: [0, 1],
            scale: [0.82, 1],
            rotate: [-8, 0],
            duration: 760,
            ease: 'outBack(1.3)',
          })
          tl.add(
            copyGroup.querySelectorAll('[data-about-title]'),
            {
              opacity: [0, 1],
              translateY: [32, 0],
              scale: [0.95, 1],
              duration: 860,
              delay: stagger(150),
              ease: 'outBack(1.2)',
            },
            140,
          )
          tl.add(
            copyGroup.querySelectorAll('[data-about-copy]'),
            {
              opacity: [0, 1],
              translateY: [24, 0],
              duration: 780,
              ease: 'outQuad',
            },
            380,
          )
          tl.add(
            copyGroup.querySelectorAll('[data-spark]'),
            {
              opacity: [0, 1],
              scale: [0.55, 1],
              duration: 680,
              ease: 'outBack(1.4)',
            },
            440,
          )
          tl.add(
            copyGroup.querySelectorAll('[data-plus-in]'),
            {
              opacity: [0, 1],
              scale: [0.35, 1],
              duration: 680,
              delay: stagger(110),
              ease: 'outBack(1.6)',
            },
            480,
          )
          tl.add(
            copyGroup.querySelectorAll('[data-about-cursor]'),
            {
              opacity: [0, 1],
              translateX: [70, 0],
              translateY: [55, 0],
              scale: [0.6, 1],
              duration: 760,
              ease: 'outBack(1.5)',
            },
            620,
          )
          drawScribbles(copyGroup, { delay: 560, duration: 1200 })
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
    <section id="tentang" ref={root} className="relative overflow-x-clip bg-canvas text-ink">

      <div className="relative mx-auto grid max-w-[1280px] items-center gap-6 px-5 py-10 sm:gap-8 sm:px-6 md:grid-cols-[85fr_83fr] md:py-24">
        {/* Foto di dalam jendela + maskot */}
        <div data-about-art-block className="order-2 md:order-none">
        <svg viewBox="905 125 895 635" role="img" aria-label={ABOUT.photoAlt} className="mx-auto block h-auto w-full max-w-[560px] md:max-w-none">
          <defs>
            {/* Titik mengikuti warna bentuk aslinya */}
            <filter id={grain.dots} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
              <feTurbulence type="fractalNoise" baseFrequency="0.5" numOctaves="1" seed="7" result="noise" />
              <feColorMatrix in="noise" result="specks" type="matrix"
                values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  18 0 0 0 -10" />
              <feComposite in="SourceGraphic" in2="specks" operator="in" />
            </filter>

            {/* Titik gelap yang mengikuti siluet gambar (untuk ilustrasi) */}
            <filter id={grain.shade} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
              <feTurbulence type="fractalNoise" baseFrequency="0.6" numOctaves="1" seed="3" result="noise" />
              <feColorMatrix in="noise" result="specks" type="matrix"
                values="0 0 0 0 0.04  0 0 0 0 0.12  0 0 0 0 0.09  18 0 0 0 -10" />
              <feComposite in="specks" in2="SourceAlpha" operator="in" />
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
          </defs>

          <g data-about-frame style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
            <ellipse cx="1300" cy="697" rx="370" ry="38" className="fill-lime" opacity="0.4" />
            <path d={FRAME} className="fill-paper stroke-ink" strokeWidth="7" />
            <path d={SCREEN} className="fill-primary" />
            <Grain ids={grain}>
              <path d={SCREEN} className="fill-forest" />
            </Grain>

            <g className="stroke-ink" strokeWidth="3">
              <circle cx="1149" cy="210" r="10" className="fill-coral" />
              <circle cx="1180" cy="213" r="10" className="fill-sun" />
              <circle cx="1210" cy="216" r="10" className="fill-primary" />
            </g>
          </g>

          {/* Badge code */}
          <g transform="translate(1040 325) rotate(-13)">
            <g data-about-badge-l style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
              <g data-bob="7" style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
                <rect x="-55" y="-33" width="122" height="80" rx="14" className="fill-forest" />
                <rect x="-61" y="-40" width="122" height="80" rx="14" className="fill-ink" />
                <Grain ids={grain}>
                  <rect x="-61" y="-40" width="122" height="80" rx="14" className="fill-primary" />
                </Grain>
                <g className="fill-none stroke-primary" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M-16-15 L-31 0 L-16 15" />
                  <path d="M7-19 L-7 19" />
                  <path d="M16-15 L31 0 L16 15" />
                </g>
              </g>
            </g>
          </g>

          {/* Lapisan depan: foto + monyet, lalu bercak tipis di bagian bawahnya */}
          <g data-about-art style={{ transformBox: 'fill-box', transformOrigin: 'center bottom' }}>
            <image href={duo} x="990" y="170" width="710" height="550" pointerEvents="none" />
          </g>

          {/* Stiker ajakan */}
          <g transform="translate(1650 251) rotate(-8)">
            <g data-about-badge-r style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
              <g data-bob="6" style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
                <rect x="-76" y="-31" width="166" height="76" rx="14" className="fill-ink" />
                <rect x="-83" y="-38" width="166" height="76" rx="14" className="fill-paper stroke-ink" strokeWidth="5" />
                <Grain ids={grain} opacity={0.2}>
                  <rect x="-83" y="-38" width="166" height="76" rx="14" className="fill-forest" />
                </Grain>
                <g textAnchor="middle" fontSize="15.5" fontWeight="800" className="fill-ink font-sans">
                  <text y="-6">LET’S BUILD</text>
                  <text y="19">SOMETHING COOL!</text>
                </g>
                <path data-scribble d="M-62 52 L48 44 L-8 58 L30 56" fill="none" className="stroke-primary" strokeWidth="7"
                  strokeLinecap="round" strokeLinejoin="round" />
              </g>
            </g>
          </g>

          {/* Stiker bintang */}
          <g transform="translate(1717 660) rotate(12)">
            <g data-about-badge-r style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
              <g data-bob="5" style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
                <rect x="-28" y="-27" width="68" height="68" rx="13" className="fill-forest" />
                <rect x="-34" y="-34" width="68" height="68" rx="13" className="fill-paper stroke-ink" strokeWidth="5" />
                <Grain ids={grain} opacity={0.25}>
                  <rect x="-34" y="-34" width="68" height="68" rx="13" className="fill-forest" />
                </Grain>
                <path d="M0-20 Q4-4 20 0 Q4 4 0 20 Q-4 4-20 0 Q-4-4 0-20Z" className="fill-ink" />
              </g>
            </g>
          </g>

          <g data-spark style={{ transformBox: 'fill-box', transformOrigin: 'center' }} className="stroke-sun" strokeWidth="13" strokeLinecap="round">
            <path data-scribble d="M1022 232 L1060 241" />
            <path data-scribble d="M1037 195 L1068 222" />
            <path data-scribble d="M1071 170 L1087 209" />
          </g>
          <Plus x={990} y={478} />
          <Plus x={1652} y={404} />
        </svg>
        </div>

        <div data-about-copy-block>
          <h2 className="sr-only">About me: kenalan dulu</h2>
          <svg aria-hidden="true" viewBox="765 135 875 495" className="hidden h-auto w-full md:block">
            <g transform="translate(896 200) rotate(-5)">
              <g data-about-badge-l style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
                <rect x="-104" y="-25" width="218" height="64" rx="14" className="fill-primary" />
                <rect x="-110" y="-32" width="218" height="64" rx="14" className="fill-paper stroke-ink" strokeWidth="6" />
                <Grain ids={grain} opacity={0.2}>
                  <rect x="-110" y="-32" width="218" height="64" rx="14" className="fill-forest" />
                </Grain>
                <text x="-1" y="12" textAnchor="middle" fontSize="33" fontWeight="800" className="fill-ink font-sans">
                  {ABOUT.badge}
                </text>
              </g>
            </g>

            {[
              { transform: 'translate(812 418) rotate(-4.5)', size: 178, length: 748, text: ABOUT.title[0] },
              { transform: 'translate(902 566) rotate(-2)', size: 150, length: 496, text: ABOUT.title[1] },
            ].map((t) => (
              <g key={t.transform} transform={t.transform}>
                <g data-about-title style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
                  <text fontSize={t.size} textLength={t.length} lengthAdjust="spacingAndGlyphs" className="fill-ink font-display">
                    {t.text}
                  </text>
                  <g mask={`url(#${grain.title})`} opacity="0.7" pointerEvents="none" className="select-none" aria-hidden="true">
                    <g filter={`url(#${grain.dots})`}>
                      <text fontSize={t.size} textLength={t.length} lengthAdjust="spacingAndGlyphs" className="fill-primary font-display">
                        {t.text}
                      </text>
                    </g>
                  </g>
                </g>
              </g>
            ))}

            <Plus x={1455} y={440} />
            <g transform="translate(1506 505) rotate(-8)">
              <g data-about-cursor style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
                <g data-bob="5" style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
                  <path d="M0 0 L78 40 L46 48 L68 80 L48 94 L27 60 L4 84Z"
                    className="fill-lime stroke-ink" strokeWidth="7" strokeLinejoin="round" />
                </g>
              </g>
            </g>
          </svg>

          {/* Judul versi HP: disusun di tengah */}
          <svg aria-hidden="true" viewBox="85 770 860 475" className="mx-auto block h-auto w-full max-w-[480px] md:hidden">
            <g transform="translate(512 838) rotate(-2)">
              <g data-about-badge-l style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
                <rect x="-138" y="-28" width="296" height="76" rx="16" className="fill-primary" />
                <rect x="-148" y="-38" width="296" height="76" rx="16" className="fill-paper stroke-ink" strokeWidth="6" />
                <text y="15" textAnchor="middle" fontSize="42" fontWeight="800" className="fill-ink font-sans">
                  {ABOUT.badge}
                </text>
              </g>
            </g>
            {[
              { transform: 'translate(136 1062) rotate(-3)', size: 190, length: 764, text: ABOUT.title[0] },
              { transform: 'translate(268 1208) rotate(-2.5)', size: 178, length: 514, text: ABOUT.title[1] },
            ].map((t) => (
              <g key={t.transform} transform={t.transform}>
                <g data-about-title style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
                  <text fontSize={t.size} textLength={t.length} lengthAdjust="spacingAndGlyphs" className="fill-ink font-display">
                    {t.text}
                  </text>
                  <g mask={`url(#${grain.title})`} opacity="0.7" pointerEvents="none" className="select-none" aria-hidden="true">
                    <g filter={`url(#${grain.dots})`}>
                      <text fontSize={t.size} textLength={t.length} lengthAdjust="spacingAndGlyphs" className="fill-primary font-display">
                        {t.text}
                      </text>
                    </g>
                  </g>
                </g>
              </g>
            ))}
            <g data-spark style={{ transformBox: 'fill-box', transformOrigin: 'center' }} className="stroke-primary" strokeWidth="13" strokeLinecap="round">
              <path data-scribble d="M822 1090 L842 1055" />
              <path data-scribble d="M845 1112 L879 1086" />
              <path data-scribble d="M855 1136 L894 1128" />
            </g>
          </svg>

          <p data-about-copy className="mx-auto mt-3 max-w-[34ch] text-center text-base leading-relaxed text-muted sm:mt-4 sm:text-lg md:mx-0 md:ml-[14%] md:text-left md:text-[1.35rem]">
            {ABOUT.text}
          </p>
          <svg aria-hidden="true" viewBox="955 725 290 70" className="mx-auto mt-4 block w-40 fill-none stroke-primary sm:mt-5 sm:w-52 md:mx-0 md:ml-[18%]">
            <path data-scribble d="M965 775 C1050 748 1150 738 1228 740 L1025 782 C1080 766 1130 765 1175 768"
              strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </section>
  )
}