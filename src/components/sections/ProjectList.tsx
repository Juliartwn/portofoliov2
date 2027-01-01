import { useEffect, useRef, useState } from 'react'
import { animate, createScope, createTimeline, stagger } from 'animejs'
import { ArrowUpRight, Code2, Plus } from 'lucide-react'
import { PROJECTS } from '../../data/projects'
import { observeOnScreen } from '../../utils/motion'
import { Button } from '../ui/Button'
import { MonkeyMascot, type MonkeyPose } from '../ui/MonkeyMascot'
import { Tag } from '../ui/Tag'

const PROJECT_POSES: readonly MonkeyPose[] = ['laptop', 'chill', 'proud']
const PAGE_SIZE = 3

type RowProps = {
  project: (typeof PROJECTS)[number]
  idx: number
  dots: string
  fade: string
}

function ProjectRow({ project, idx, dots, fade }: RowProps) {
  const rowRef = useRef<HTMLElement>(null)
  const reversed = idx % 2 === 1
  const pose = PROJECT_POSES[idx % PROJECT_POSES.length]

  // Tiap baris mengatur animasinya sendiri, jadi proyek yang baru dimuat ikut teranimasi
  useEffect(() => {
    const row = rowRef.current
    if (!row) return
    let stop: (() => void) | null | undefined

    const scope = createScope({
      root: rowRef,
      mediaQueries: { reduceMotion: '(prefers-reduced-motion: reduce)' },
    }).add((self) => {
      if (self?.matches.reduceMotion) return

      const dir = idx % 2 === 0 ? -1 : 1
      const shadow = row.querySelector<HTMLElement>('[data-project-shadow]')
      const frame = row.querySelector<HTMLElement>('[data-project-frame]')
      const mascot = row.querySelector<HTMLElement>('[data-project-monkey]')
      const texts = row.querySelectorAll<HTMLElement>('[data-project-text]')

      for (const node of [shadow, frame, mascot, ...texts]) {
        if (node) node.style.opacity = '0'
      }

      stop = observeOnScreen(row, () => {
        const tl = createTimeline()
        if (frame) {
          tl.add(frame, {
            opacity: [0, 1],
            translateX: [dir * 42, 0],
            translateY: [24, 0],
            rotate: [dir * 2.5, 0],
            duration: 920,
            ease: 'outBack(1.2)',
          }, 0)
        }
        // Bayangan hijau melebar dari tengah
        if (shadow) {
          tl.add(shadow, {
            opacity: [0, 0.4],
            scaleX: [0.3, 1],
            scaleY: [0.5, 1],
            duration: 900,
            ease: 'outBack(1.3)',
          }, 260)
        }
        if (mascot) {
          tl.add(mascot, {
            opacity: [0, 1],
            translateY: [38, 0],
            scale: [0.82, 1],
            rotate: [dir * -10, 0],
            duration: 860,
            ease: 'outBack(1.4)',
          }, 340)
        }
        tl.add(texts, {
          opacity: [0, 1],
          translateY: [22, 0],
          duration: 720,
          delay: stagger(120),
          ease: 'outQuad',
        }, 220)
      })
    })

    return () => {
      stop?.()
      scope.revert()
    }
  }, [idx])

  return (
    <article ref={rowRef} className="grid items-center gap-7 sm:gap-10 lg:grid-cols-12 lg:gap-14">
      <div className={`relative min-w-0 lg:col-span-7 ${reversed ? 'lg:order-2' : 'lg:order-1'}`}>
        {/* Bayangan lantai */}
        <div data-project-shadow aria-hidden="true"
          className="absolute -inset-x-6 -bottom-6 h-16 rounded-[50%] bg-lime opacity-40" />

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
            className={`relative rounded-2xl border-[3px] border-ink bg-forest p-2.5 shadow-[5px_6px_0_#0f1f19] transition-transform duration-200 hover:rotate-0 sm:p-3 sm:shadow-[8px_10px_0_#0f1f19] md:p-4 ${project.tiltClass}`}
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
        <div data-project-text className="flex flex-wrap items-center gap-2">
          <Tag variant={project.badgeColor}>{project.category}</Tag>
          <span className="font-mono text-xs font-medium text-muted tabular-nums">
            {project.year} · pribadi
          </span>
        </div>

        <h3 data-project-text className="mt-3 font-sans text-xl leading-[1.2] font-bold text-ink sm:mt-4 sm:text-2xl md:text-[32px]">
          {project.title}
        </h3>

        <p data-project-text className="mt-3 max-w-[46ch] text-sm leading-[1.6] text-muted sm:mt-4 sm:text-base">
          {project.description}
        </p>

        <div data-project-text className="mt-4 flex flex-wrap gap-2 sm:mt-5 sm:gap-2.5">
          {project.tools.map((tool) => (
            <span key={tool}
              className="rounded-full border-2 border-ink/25 bg-paper px-3 py-1 text-[11px] font-bold text-ink sm:px-4 sm:py-1.5 sm:text-xs">
              {tool}
            </span>
          ))}
        </div>

        <div data-project-text className="mt-5 flex flex-wrap items-center gap-2.5 sm:mt-7 sm:gap-3">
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
}

function LoadMoreButton({ count, onClick }: { count: number; onClick: () => void }) {
  const wrapRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const wrap = wrapRef.current
    if (!wrap) return
    let stop: (() => void) | null | undefined

    const scope = createScope({
      root: wrapRef,
      mediaQueries: { reduceMotion: '(prefers-reduced-motion: reduce)' },
    }).add((self) => {
      if (self?.matches.reduceMotion) return
      wrap.style.opacity = '0'
      stop = observeOnScreen(wrap, () => {
        animate(wrap, {
          opacity: [0, 1],
          translateY: [32, 0],
          scale: [0.7, 1],
          duration: 760,
          ease: 'outBack(1.8)',
        })
      }, { triggerRatio: 0.92 })
    })

    return () => {
      stop?.()
      scope.revert()
    }
  }, [])

  return (
    <div ref={wrapRef} className="mt-16 flex justify-center sm:mt-20">
      <button
        type="button"
        onClick={onClick}
        className="inline-flex cursor-pointer items-center gap-2 rounded-full border-[3px] border-ink bg-lime px-6 py-3 text-sm font-extrabold text-ink uppercase shadow-[5px_6px_0_#0f1f19] transition-[transform,box-shadow] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[3px_4px_0_#0f1f19] sm:text-base"
      >
        <Plus className="h-5 w-5" strokeWidth={2.8} />
        Lihat Lagi
      </button>
    </div>
  )
}

export function ProjectList({ dots, fade }: { dots: string; fade: string }) {
  const [visible, setVisible] = useState(PAGE_SIZE)
  const remaining = PROJECTS.length - visible

  return (
    <div className="mt-10 sm:mt-14 md:mt-16">
      <div className="flex flex-col gap-14 sm:gap-20 md:gap-28">
        {PROJECTS.slice(0, visible).map((project, idx) => (
          <ProjectRow key={project.id} project={project} idx={idx} dots={dots} fade={fade} />
        ))}
      </div>

      {/* key membuat animasi diputar lagi di posisi baru setelah proyek bertambah */}
      {remaining > 0 && (
        <LoadMoreButton key={visible} count={Math.min(PAGE_SIZE, remaining)}
          onClick={() => setVisible((n) => n + PAGE_SIZE)} />
      )}
    </div>
  )
}