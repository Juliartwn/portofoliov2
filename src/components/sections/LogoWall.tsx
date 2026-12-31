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
      for (const node of el.querySelectorAll<HTMLElement>(
        '[data-reveal], [data-row-enter-l], [data-row-enter-r]',
      )) {
        node.style.opacity = '0'
      }
    },
    onEnter: () => {
      const tl = createTimeline()
      tl.add('[data-reveal]', {
        opacity: [0, 1],
        translateY: [26, 0],
        duration: 820,
        delay: stagger(140),
        ease: 'outQuad',
      })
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
    },
  })

  return (
    <section
      id="tools"
      ref={sectionRef}
      aria-labelledby="logowall-heading"
      className="marquee-wrap overflow-x-clip bg-canvas py-10 sm:py-14 md:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-5 text-center sm:px-6">
        <p data-reveal className="text-[11px] font-bold tracking-widest text-muted uppercase sm:text-xs">
          {SITE.logoWall.eyebrow}
        </p>
        <h2
          id="logowall-heading"
          data-reveal
          className="mt-2 font-display text-[clamp(2rem,8.5vw,4.5rem)] leading-[0.95] tracking-[-0.01em] text-ink uppercase"
        >
          {SITE.logoWall.heading}
        </h2>
        <p data-reveal className="mx-auto mt-2.5 max-w-[52ch] text-xs text-muted sm:mt-3 sm:text-sm">
          {SITE.logoWall.note}
        </p>
      </div>

      <div className="mt-7 flex flex-col gap-2 sm:mt-10 sm:gap-3">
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
