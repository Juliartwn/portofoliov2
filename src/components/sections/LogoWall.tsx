import { useEffect } from 'react'
import { animate, createScope, onScroll } from 'animejs'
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
import { useReveal } from '../../hooks/useReveal'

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
    <div className="inline-flex shrink-0 items-center gap-2.5 px-6 py-3 text-ink/75 transition-colors duration-150 hover:text-ink">
      {renderLogoIcon(item)}
      <span className="font-display text-2xl tracking-wide uppercase md:text-3xl">
        {item.name}
      </span>
    </div>
  )
}

export function LogoWall() {
  const sectionRef = useReveal<HTMLElement>()

  useEffect(() => {
    const scope = createScope({
      root: sectionRef,
      mediaQueries: { reduceMotion: '(prefers-reduced-motion: reduce)' },
    }).add((self) => {
      if (self?.matches.reduceMotion) return
      const el = sectionRef.current
      if (!el) return

      const scrollOpt = () =>
        onScroll({
          target: el,
          enter: 'bottom top',
          leave: 'top bottom',
          sync: 0.25,
        })

      animate('[data-row-shift-l]', {
        translateX: [28, -48],
        ease: 'linear',
        autoplay: scrollOpt(),
      })

      animate('[data-row-shift-r]', {
        translateX: [-48, 28],
        ease: 'linear',
        autoplay: scrollOpt(),
      })
    })

    return () => {
      scope.revert()
    }
  }, [sectionRef])

  return (
    <section
      id="tools"
      ref={sectionRef}
      aria-labelledby="logowall-heading"
      className="marquee-wrap overflow-x-clip bg-canvas py-14 md:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-6 text-center">
        <p data-reveal className="text-xs font-bold tracking-widest text-muted uppercase">
          {SITE.logoWall.eyebrow}
        </p>
        <h2
          id="logowall-heading"
          data-reveal
          className="mt-2 font-display text-[clamp(2.4rem,6vw,4.5rem)] leading-[0.95] tracking-[-0.01em] text-ink uppercase"
        >
          {SITE.logoWall.heading}
        </h2>
        <p data-reveal className="mx-auto mt-3 max-w-[52ch] text-sm text-muted">
          {SITE.logoWall.note}
        </p>
      </div>

      <div className="mt-10 flex flex-col gap-3">
        {/* Row 1 scrolling left */}
        <div data-row-shift-l>
          <div className="flex w-max animate-marquee-left items-center">
            {[...LOGO_ROW_TOP, ...LOGO_ROW_TOP].map((item, idx) => (
              <LogoChip key={`top-${item.name}-${idx}`} item={item} />
            ))}
          </div>
        </div>

        {/* Row 2 scrolling right */}
        <div data-row-shift-r className="border-t border-ink/10 pt-3">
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
