import { useEffect, useRef } from 'react'
import { animate, createScope, createTimeline } from 'animejs'
import { SITE } from '../../data/site'
import { MonkeyMascot } from './MonkeyMascot'

interface LoadingScreenProps {
  /** Called right as the exit curtain begins lifting so Hero can start animating seamlessly. */
  onReveal: () => void
  /** Called once the exit curtain finishes so the overlay can unmount. */
  onDone: () => void
}

const STATUS_MESSAGES = [
  { at: 0, text: 'Menyiapkan piksel...' },
  { at: 32, text: 'Memanggil maskot monyet...' },
  { at: 68, text: 'Merapikan layout & animasi...' },
  { at: 96, text: 'Siap meluncur!' },
] as const

export function LoadingScreen({ onReveal, onDone }: LoadingScreenProps) {
  const root = useRef<HTMLDivElement>(null)
  const percentRef = useRef<HTMLSpanElement>(null)
  const statusRef = useRef<HTMLParagraphElement>(null)
  const onRevealRef = useRef(onReveal)
  const onDoneRef = useRef(onDone)

  useEffect(() => {
    onRevealRef.current = onReveal
    onDoneRef.current = onDone
  })

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      onRevealRef.current()
      onDoneRef.current()
      return
    }

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    let revealed = false
    let cancelled = false

    const safeReveal = () => {
      if (revealed || cancelled) return
      revealed = true
      onRevealRef.current()
    }

    const scope = createScope({ root }).add(() => {
      const counter = { value: 0 }

      // Gentle bounce on the monkey mascot
      animate('[data-loader-monkey]', {
        translateY: [-6, 6],
        rotate: [-3, 3],
        duration: 460,
        ease: 'inOutSine',
        loop: true,
        alternate: true,
      })

      // Blinking accent dots
      animate('[data-loader-dot]', {
        opacity: [0.35, 1],
        scale: [0.85, 1.15],
        duration: 420,
        ease: 'inOutSine',
        loop: true,
        alternate: true,
      })

      // Entrance pop for the loader card
      const tl = createTimeline()

      tl.add('[data-loader-card]', {
        opacity: [0, 1],
        scale: [0.9, 1],
        rotate: [-4, -1.5],
        duration: 340,
        ease: 'outBack(1.6)',
      })

      tl.add(
        '[data-loader-bar]',
        {
          scaleX: [0, 1],
          duration: 1050,
          ease: 'inOutQuart',
        },
        140,
      )

      tl.add(
        counter,
        {
          value: [0, 100],
          duration: 1050,
          ease: 'inOutQuart',
          onUpdate: () => {
            const pct = Math.round(counter.value)
            if (percentRef.current) {
              percentRef.current.textContent = `${String(pct).padStart(2, '0')}%`
            }
            if (statusRef.current) {
              let msg: string = STATUS_MESSAGES[0].text
              for (const step of STATUS_MESSAGES) {
                if (pct >= step.at) msg = step.text
              }
              statusRef.current.textContent = msg
            }
          },
        },
        140,
      )

      // Brief confident hold, then lift curtain upward to reveal Hero
      tl.add(
        '[data-loader-card]',
        {
          translateY: [0, -32],
          opacity: [1, 0],
          scale: [1, 0.96],
          duration: 280,
          ease: 'inQuad',
          onComplete: () => {
            // Start Hero entrance while curtain is lifting
            safeReveal()
          },
        },
        '+=140',
      )

      tl.add(
        '[data-loader-curtain]',
        {
          translateY: ['0%', '-100%'],
          duration: 540,
          ease: 'inOutExpo',
          onComplete: () => {
            if (!cancelled) {
              document.body.style.overflow = prevOverflow
              onDoneRef.current()
            }
          },
        },
        '-=140',
      )
    })

    // Ensure fonts kick off loading promptly (no hard block)
    void document.fonts?.ready

    return () => {
      cancelled = true
      document.body.style.overflow = prevOverflow
      scope.revert()
    }
  }, [])

  return (
    <div
      ref={root}
      role="status"
      aria-live="polite"
      aria-label="Memuat portofolio Julltwn"
      className="pointer-events-auto fixed inset-0 z-[999]"
    >
      <div
        data-loader-curtain
        className="flex h-full w-full flex-col items-center justify-center border-b-[4px] border-ink bg-ink px-6 text-on-dark"
      >
        <div
          data-loader-card
          className="relative w-full max-w-sm rounded-2xl border-[3px] border-ink bg-canvas p-7 text-center text-ink shadow-panel-primary"
        >
          <div className="mb-4 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-lime px-3 py-1 font-mono text-[11px] font-bold text-ink uppercase">
              <span
                data-loader-dot
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-ink"
              />
              {SITE.brand}
            </span>
            <span
              ref={percentRef}
              className="font-mono text-sm font-bold text-ink tabular-nums"
            >
              00%
            </span>
          </div>

          <div className="flex justify-center py-2">
            <div data-loader-monkey className="inline-block">
              <MonkeyMascot
                pose="laptop"
                className="h-24 w-24 sm:h-28 sm:w-28"
                title="Maskot monyet sedang memuat portofolio"
              />
            </div>
          </div>

          <p className="mt-2 font-display text-4xl leading-none tracking-tight text-ink uppercase sm:text-5xl">
            JULLTWN.
          </p>

          <p
            ref={statusRef}
            className="mt-2 font-mono text-xs font-medium text-muted"
          >
            Menyiapkan piksel...
          </p>

          {/* Chunky neo-brutalist progress bar */}
          <div
            aria-hidden="true"
            className="mt-5 h-4 w-full overflow-hidden rounded-full border-2 border-ink bg-paper p-0.5"
          >
            <div
              data-loader-bar
              className="h-full w-full origin-left rounded-full bg-primary"
              style={{ transform: 'scaleX(0)' }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
