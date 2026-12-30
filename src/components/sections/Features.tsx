import { useEffect, useId, type ReactNode } from 'react'
import { animate, createScope, onScroll, stagger } from 'animejs'
import { ArrowUpRight, Code2 } from 'lucide-react'
import { PROJECTS } from '../../data/projects'
import { SITE } from '../../data/site'
import { useReveal } from '../../hooks/useReveal'
import waveArt from '../../assets/projects-wave.webp'
import { Button } from '../ui/Button'
import { MonkeyMascot, type MonkeyPose } from '../ui/MonkeyMascot'
import { Tag } from '../ui/Tag'

const PROJECT_POSES: readonly MonkeyPose[] = ['laptop', 'chill', 'proud']

const PLUS = 'M-5-17H5V-5H17V5H5V17H-5V5H-17V-5H-5Z'

function Twinkle({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(.75)`}>
      <path data-twinkle d={PLUS} className="fill-primary" style={{ transformBox: 'fill-box', transformOrigin: 'center' }} />
    </g>
  )
}

type Ids = { dots: string; fade: string; titleMask: string }

/** Kartu stiker dengan bayangan dan bercak. x, y = titik tengah. */
function Card({ x, y, w, h, rotate, fill, ids, children }: {
  x: number; y: number; w: number; h: number; rotate: number; fill: string; ids: Ids; children: ReactNode
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      <rect x={-w / 2 + 6} y={-h / 2 + 8} width={w} height={h} rx="14" className="fill-forest stroke-ink" strokeWidth="4" />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx="14" className={`${fill} stroke-ink`} strokeWidth="5" />
      <g mask={`url(#${ids.fade})`} opacity="0.25">
        <rect x={-w / 2} y={-h / 2} width={w} height={h} rx="14" className="fill-primary" filter={`url(#${ids.dots})`} />
      </g>
      {children}
    </g>
  )
}

/** Headline bergaya poster, koordinat mengikuti mockup selebar 1536. */
function Headline({ ids, mobile = false }: { ids: Ids; mobile?: boolean }) {
  const title = { fontSize: 175, textLength: 925, lengthAdjust: 'spacingAndGlyphs' } as const
  return (
    <svg aria-hidden="true" viewBox={mobile ? '225 50 1085 400' : '30 50 1485 445'}
      className={mobile ? 'block h-auto w-full md:hidden' : 'hidden h-auto w-full md:block'}>
      <g transform="translate(308 330) rotate(-4.6)" className="font-display">
        <g data-feat-title style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
          <text {...title} className="fill-ink">{SITE.features.headingTop}</text>
          <g mask={`url(#${ids.titleMask})`} opacity="0.7" pointerEvents="none" className="select-none" aria-hidden="true">
            <g filter={`url(#${ids.dots})`}>
              <text {...title} className="fill-primary">{SITE.features.headingTop}</text>
            </g>
          </g>
        </g>
      </g>

      <g transform="translate(814 319) rotate(-3.4)">
        <g data-feat-sub style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
          <rect x="-309" y="-30" width="618" height="76" rx="16" className="fill-lime stroke-ink" strokeWidth="6" />
          <text y="36" textAnchor="middle" fontSize="66" textLength="546" lengthAdjust="spacingAndGlyphs"
            className="fill-ink font-display">
            {SITE.features.headingSub}
          </text>
        </g>
      </g>

      <image href={waveArt} x="230" y="50" width="240" height="184" pointerEvents="none" />

      <g pointerEvents="none" fill="none" className="stroke-primary" strokeWidth="10" strokeLinecap="round">
        <path d="M486 122 L498 104 M495 137 L518 123 M498 152 L521 150" />
        <path d="M1253 190 L1274 171 M1259 208 L1289 199 M1261 223 L1288 228" />
        <path d="M1152 275 L1198 272 M1162 291 L1188 289" />
      </g>
      <Twinkle x={255} y={104} />
      <Twinkle x={456} y={402} />

      {!mobile && (
        <g>
          <g data-feat-sticker-l style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
            <Card ids={ids} x={120} y={188} w={175} h={54} rotate={-15} fill="fill-paper">
              <path d="M-68-12 h12 l5 5 h13 v19 h-30z" className="fill-primary stroke-ink" strokeWidth="4" strokeLinejoin="round" />
              <text x="22" y="6" textAnchor="middle" fontSize="18" fontWeight="800" className="fill-ink font-sans">PROJECTS</text>
            </Card>
          </g>
          <g data-feat-sticker-l style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
            <Card ids={ids} x={142} y={350} w={112} h={88} rotate={-21} fill="fill-ink">
              <g fill="none" className="stroke-primary" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round">
                <path d="M-19-11 L-33 4 L-19 19 M7-16 L-7 24 M19-11 L33 4 L19 19" />
              </g>
            </Card>
          </g>
          <g data-feat-sticker-r style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
            <Card ids={ids} x={1412} y={240} w={142} h={114} rotate={15} fill="fill-ink">
              <path d="M-48 34 L-14-20 L6 10 L18-4 L46 34Z" className="fill-primary" />
              <circle cx="22" cy="-18" r="9" className="fill-primary" />
            </Card>
          </g>
          <g data-feat-sticker-r style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
            <Card ids={ids} x={1366} y={390} w={128} h={102} rotate={14} fill="fill-paper">
              <g textAnchor="middle" fontSize="23" fontWeight="800" className="fill-ink font-sans">
                <text y="-18">BUILD</text>
                <text y="9">EXPLORE</text>
                <text y="36">LEARN</text>
              </g>
            </Card>
          </g>
          <path d="M1404 440 L1446 466 L1426 470 L1437 489 L1423 496 L1413 476 L1400 488Z"
            className="fill-paper stroke-ink" strokeWidth="5" strokeLinejoin="round" />
          <Twinkle x={178} y={232} />
          <Twinkle x={1453} y={152} />
          <Twinkle x={1467} y={360} />
        </g>
      )}
    </svg>
  )
}

export function Features() {
  const sectionRef = useReveal<HTMLElement>()
  const uid = useId().replace(/:/g, '')
  const dots = `dots-${uid}`
  const fade = `fade-${uid}`
  const titleMask = `title-${uid}`
  const ids: Ids = { dots, fade, titleMask }

  useEffect(() => {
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

      const el = sectionRef.current
      if (!el) return

      const headingEl = el.querySelector<HTMLElement>('[data-feat-heading]')
      if (headingEl) {
        const headingScroll = () =>
          onScroll({
            target: headingEl,
            enter: 'bottom top',
            leave: 'top bottom',
            sync: 0.25,
          })

        animate('[data-feat-title]', {
          rotate: [3, -2],
          translateY: [22, -16],
          ease: 'linear',
          autoplay: headingScroll(),
        })

        animate('[data-feat-sub]', {
          translateX: [-24, 20],
          rotate: [-2, 2],
          ease: 'linear',
          autoplay: headingScroll(),
        })

        animate('[data-feat-sticker-l]', {
          translateY: [38, -42],
          translateX: [-16, 10],
          rotate: [-8, 6],
          ease: 'linear',
          autoplay: headingScroll(),
        })

        animate('[data-feat-sticker-r]', {
          translateY: [48, -36],
          translateX: [16, -10],
          rotate: [8, -6],
          ease: 'linear',
          autoplay: headingScroll(),
        })
      }

      const projectCards = el.querySelectorAll<HTMLElement>('[data-project-row]')
      projectCards.forEach((row, idx) => {
        const dir = idx % 2 === 0 ? -1 : 1
        const mascot = row.querySelector<HTMLElement>('[data-project-monkey]')
        const frame = row.querySelector<HTMLElement>('[data-project-frame]')

        if (mascot) {
          animate(mascot, {
            translateY: [34, -26],
            rotate: [dir * -6, dir * 5],
            ease: 'linear',
            autoplay: onScroll({
              target: row,
              enter: 'bottom top',
              leave: 'top bottom',
              sync: 0.25,
            }),
          })
        }

        if (frame) {
          animate(frame, {
            translateY: [28, -14],
            rotate: [dir * 1.4, dir * -1.2],
            ease: 'linear',
            autoplay: onScroll({
              target: row,
              enter: 'bottom top',
              leave: 'center center',
              sync: 0.25,
            }),
          })
        }
      })
    })
    return () => {
      scope.revert()
    }
  }, [sectionRef])

  return (
    <section
      id="proyek"
      ref={sectionRef}
      aria-labelledby="features-heading"
      className="section-poster relative overflow-x-clip bg-canvas"
    >
      {/* Filter dan mask bercak */}
      <svg aria-hidden="true" width="0" height="0" className="absolute">
        <defs>
          <filter id={dots} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency="0.5" numOctaves="1" seed="7" result="noise" />
            <feColorMatrix in="noise" result="specks" type="matrix"
              values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  18 0 0 0 -10" />
            <feComposite in="SourceGraphic" in2="specks" operator="in" />
          </filter>
          <linearGradient id={`${fade}-g`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0.3" stopColor="black" />
            <stop offset="1" stopColor="white" />
          </linearGradient>
          <mask id={fade} maskContentUnits="objectBoundingBox">
            <rect width="1" height="1" fill={`url(#${fade}-g)`} />
          </mask>
          <linearGradient id={`${titleMask}-g`} gradientUnits="userSpaceOnUse" x1="0" y1="-80" x2="0" y2="0">
            <stop offset="0" stopColor="black" />
            <stop offset="1" stopColor="white" />
          </linearGradient>
          <mask id={titleMask} maskUnits="userSpaceOnUse" x="-20" y="-220" width="980" height="280">
            <rect x="-20" y="-220" width="980" height="280" fill={`url(#${titleMask}-g)`} />
          </mask>
        </defs>
      </svg>

      <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6">
        <div data-reveal data-feat-heading className="text-center">
          <h2 id="features-heading" className="sr-only">
            {SITE.features.headingTop} {SITE.features.headingSub}
          </h2>
          <Headline ids={ids} />
          <Headline ids={ids} mobile />
          <p className="mx-auto mt-10 max-w-[60ch] md:-mt-5 text-lg leading-relaxed text-muted">{SITE.features.intro}</p>
        </div>

        <div className="mt-10 flex flex-col gap-20 md:mt-14 md:gap-24">
          {PROJECTS.map((project, idx) => {
            const reversed = idx % 2 === 1
            const pose = PROJECT_POSES[idx % PROJECT_POSES.length]

            return (
              <article key={project.id} data-reveal data-project-row className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
                <div className={`relative min-w-0 lg:col-span-7 ${reversed ? 'lg:order-2' : 'lg:order-1'}`}>
                  {/* Bayangan lantai */}
                  <div aria-hidden="true" className="absolute -inset-x-6 -bottom-6 h-16 rounded-[50%] bg-lime opacity-40" />

                  <div
                    data-project-monkey
                    className={`pointer-events-none absolute -bottom-10 z-20 hidden sm:block ${
                      reversed ? '-right-7' : '-left-7'
                    }`}
                  >
                    <MonkeyMascot pose={pose} className="h-24 w-24 lg:h-28 lg:w-28"
                      title={`Maskot monyet menemani ${project.title}`} />
                  </div>

                  <div data-project-frame>
                    <div
                      className={`relative rounded-2xl border-[3px] border-ink bg-forest p-3 shadow-[8px_10px_0_#0f1f19] transition-transform duration-200 hover:rotate-0 md:p-4 ${project.tiltClass}`}
                    >
                    <svg aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full">
                      <g mask={`url(#${fade})`} opacity="0.55">
                        <rect width="100%" height="100%" rx="13" className="fill-primary" filter={`url(#${dots})`} />
                      </g>
                    </svg>

                    <div className="relative mb-2.5 flex items-center justify-between gap-2 px-1">
                      <div className="flex items-center gap-1.5" aria-hidden="true">
                        <span className="h-3 w-3 rounded-full border border-ink bg-coral" />
                        <span className="h-3 w-3 rounded-full border border-ink bg-sun" />
                        <span className="h-3 w-3 rounded-full border border-ink bg-primary" />
                      </div>
                      <span className="font-mono text-xs text-on-dark/80 tabular-nums">
                        {project.category} · {project.year}
                      </span>
                    </div>

                    <div className="relative overflow-hidden rounded-[12px] border-2 border-ink bg-ink">
                      <img src={project.image} alt={project.imageAlt} loading="lazy"
                        className="aspect-[16/9.6] w-full object-cover" />
                    </div>
                  </div>
                  </div>
                </div>

                <div className={`min-w-0 lg:col-span-5 ${reversed ? 'lg:order-1' : 'lg:order-2'}`}>
                  <div className="flex flex-wrap items-center gap-2">
                    <Tag variant={project.badgeColor}>{project.category}</Tag>
                    <span className="font-mono text-xs font-medium text-muted tabular-nums">
                      {project.year} · pribadi
                    </span>
                  </div>

                  <h3 className="mt-4 font-sans text-2xl leading-[1.2] font-bold text-ink md:text-[32px]">
                    {project.title}
                  </h3>

                  <p className="mt-4 max-w-[46ch] text-base leading-[1.6] text-muted">{project.description}</p>

                  <div className="mt-5 flex flex-wrap gap-2.5">
                    {project.tools.map((tool) => (
                      <span key={tool}
                        className="rounded-full border-2 border-ink/25 bg-paper px-4 py-1.5 text-xs font-bold text-ink">
                        {tool}
                      </span>
                    ))}
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <Button href={project.ctaUrl} target="_blank" rel="noreferrer">
                      {project.ctaLabel}
                      <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
                    </Button>
                    {project.secondaryUrl && project.secondaryLabel ? (
                      <Button href={project.secondaryUrl} variant="outline" target="_blank" rel="noreferrer">
                        <Code2 className="h-4 w-4" strokeWidth={2} />
                        {project.secondaryLabel}
                      </Button>
                    ) : null}
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}