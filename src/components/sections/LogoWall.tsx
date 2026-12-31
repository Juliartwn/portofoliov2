import { createTimeline, stagger } from 'animejs'
import {
  Boxes,
  Code2,
  Cpu,
  GitBranch,
  Layers,
  LayoutTemplate,
  PenTool,
  Sparkles,
  Terminal,
} from 'lucide-react'
import { SITE } from '../../data/site'
import { LOGO_ROW_BOTTOM, LOGO_ROW_TOP, type LogoWallItem } from '../../data/stack'
import { useSectionEnter } from '../../hooks/useSectionEnter'
import { drawScribbles, prepareScribbles } from '../../utils/motion'

/** Tekstur bintik hijau. */
const NOISE = `url("data:image/svg+xml,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n' x='0' y='0' width='100%' height='100%' color-interpolation-filters='sRGB'><feTurbulence type='fractalNoise' baseFrequency='.65' numOctaves='1' seed='7' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .24 0 0 0 0 .81 0 0 0 0 .37 18 0 0 0 -10'/></filter><rect width='160' height='160' filter='url(#n)'/></svg>",
)}")`

const TITLE_FADE = 'linear-gradient(transparent 45%, black 90%)'

/** Judul dengan bintik di bagian bawah huruf. */
function GrainText({ children }: { children: string }) {
  return (
    <span className="relative inline-block">
      {children}
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 select-none"
        style={{
          color: 'transparent',
          backgroundImage: NOISE,
          backgroundClip: 'text',
          WebkitBackgroundClip: 'text',
          maskImage: TITLE_FADE,
          WebkitMaskImage: TITLE_FADE,
          opacity: 0.75,
        }}>
        {children}
      </span>
    </span>
  )
}

function Sparks({ className }: { className: string }) {
  return (
    <svg data-spark aria-hidden="true" viewBox="0 0 80 100" fill="none" strokeWidth="11" strokeLinecap="round"
      className={`pointer-events-none absolute w-9 md:w-16 ${className}`}>
      <path data-scribble d="M52 8 L70 50 M14 34 L52 66 M8 82 L44 88" />
    </svg>
  )
}

function renderLogoIcon(item: LogoWallItem) {
  const cls = 'h-6 w-6 shrink-0'
  if (item.name === 'Figma') return <LayoutTemplate className={cls} strokeWidth={1.75} aria-hidden="true" />
  if (item.name === 'Git' || item.name === 'GitHub') return <GitBranch className={cls} strokeWidth={1.75} aria-hidden="true" />
  if (item.name === 'VS Code') return <Terminal className={cls} strokeWidth={1.75} aria-hidden="true" />
  if (item.name === 'Node.js') return <Cpu className={cls} strokeWidth={1.75} aria-hidden="true" />
  if (item.name === 'Tailwind CSS') return <Boxes className={cls} strokeWidth={1.75} aria-hidden="true" />
  if (item.name === 'Anime.js') return <Sparkles className={cls} strokeWidth={1.75} aria-hidden="true" />
  if (item.name === 'Design System') return <Layers className={cls} strokeWidth={1.75} aria-hidden="true" />
  if (item.category === 'design') return <PenTool className={cls} strokeWidth={1.75} aria-hidden="true" />
  return <Code2 className={cls} strokeWidth={1.75} aria-hidden="true" />
}

function LogoChip({ item }: { item: LogoWallItem }) {
  return (
    <div className="inline-flex shrink-0 items-center gap-2 px-4 py-2 text-ink/75 transition-colors duration-150 hover:text-ink sm:gap-2.5 sm:px-6 sm:py-3">
      {renderLogoIcon(item)}
      <span className="font-display text-xl tracking-wide uppercase sm:text-2xl md:text-3xl">
        {item.name}
      </span>
    </div>
  )
}

export function LogoWall() {
  const sectionRef = useSectionEnter<HTMLElement>({
    onReady: (el) => {
      for (const node of el.querySelectorAll<HTMLElement | SVGElement>(
        '[data-reveal], [data-row-enter-l], [data-row-enter-r], [data-spark]',
      )) {
        node.style.opacity = '0'
      }
      prepareScribbles(el)
    },
    onEnter: (el) => {
      const tl = createTimeline()
      tl.add('[data-reveal]', {
        opacity: [0, 1],
        translateY: [26, 0],
        duration: 820,
        delay: stagger(140),
        ease: 'outQuad',
      })
      tl.add(
        '[data-spark]',
        {
          opacity: [0, 1],
          scale: [0.55, 1],
          duration: 720,
          delay: stagger(140),
          ease: 'outBack(1.4)',
        },
        220,
      )
      tl.add(
        '[data-row-enter-l]',
        {
          opacity: [0, 1],
          translateX: [-42, 0],
          duration: 920,
          ease: 'outQuad',
        },
        280,
      )
      tl.add(
        '[data-row-enter-r]',
        {
          opacity: [0, 1],
          translateX: [42, 0],
          duration: 920,
          ease: 'outQuad',
        },
        420,
      )
      drawScribbles(el, { delay: 320, duration: 1120 })
    },
  })

  return (
    <section
      id="tools"
      ref={sectionRef}
      aria-labelledby="logowall-heading"
      className="marquee-wrap relative overflow-hidden bg-canvas py-12 sm:py-16 md:py-24"
    >

      <div className="relative mx-auto max-w-[1200px] px-5 text-center sm:px-6">
        <div data-reveal className="relative mx-auto w-fit max-w-full">
          <Sparks className="-top-6 -left-4 stroke-primary md:-left-20" />
          <Sparks className="-top-8 -right-4 -scale-x-100 stroke-sun md:-right-20" />
          <h2
            id="logowall-heading"
            className="font-display text-[clamp(1.75rem,5.5vw,3.25rem)] leading-none tracking-[-0.01em] text-ink uppercase"
          >
            <span className="inline-block -rotate-1">
              <GrainText>{SITE.logoWall.heading}</GrainText>
            </span>
          </h2>
          <svg aria-hidden="true" viewBox="0 0 440 20" fill="none" preserveAspectRatio="none"
            className="mx-auto mt-2 block h-4 w-3/5 stroke-primary" strokeLinecap="round">
            <path data-scribble d="M6 14 C110 4 300 3 434 12" strokeWidth="10" />
          </svg>
        </div>
        <p data-reveal className="mx-auto mt-4 max-w-[46ch] text-base leading-relaxed text-ink md:text-xl">
          {SITE.logoWall.note}
        </p>
      </div>

      <div className="relative mt-7 flex flex-col gap-2 sm:mt-10 sm:gap-3">
        {/* Row 1 scrolling left */}
        <div data-row-enter-l>
          <div className="flex w-max animate-marquee-left items-center">
            {[...LOGO_ROW_TOP, ...LOGO_ROW_TOP].map((item, idx) => (
              <LogoChip key={`top-${item.name}-${idx}`} item={item} />
            ))}
          </div>
        </div>

        {/* Row 2 scrolling right */}
        <div data-row-enter-r className="border-t border-ink/10 pt-3">
          <div className="flex w-max animate-marquee-right items-center">
            {[...LOGO_ROW_BOTTOM, ...LOGO_ROW_BOTTOM].map((item, idx) => (
              <LogoChip key={`bot-${item.name}-${idx}`} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}