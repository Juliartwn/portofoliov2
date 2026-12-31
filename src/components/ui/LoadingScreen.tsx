import { useEffect, useRef } from 'react'
import { createScope, createTimeline } from 'animejs'
import monkeyRun from '../../assets/loading-monkey.gif'

interface LoadingScreenProps {
  onReveal: () => void
  onDone: () => void
}

const STATUS_MESSAGES = [
  { at: 0, text: 'Mengejar pisang...' },
  { at: 45, text: 'Dikit lagi ketangkep...' },
  { at: 90, text: 'Dapat! Yuk masuk!' },
] as const

export function LoadingScreen({ onReveal, onDone }: LoadingScreenProps) {
  const root = useRef<HTMLDivElement>(null)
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
      const tl = createTimeline()

      tl.add('[data-loader-content]', {
        opacity: [0, 1],
        scale: [0.92, 1],
        duration: 360,
        ease: 'outBack(1.4)',
      })

      // Ubah duration ini kalau mau monyetnya tampil lebih lama
      tl.add(
        '[data-loader-bar]',
        { scaleX: [0, 1], duration: 1900, ease: 'inOutSine' },
        160,
      )

      // Teks status mengikuti progress bar
      tl.add(
        counter,
        {
          value: [0, 100],
          duration: 1900,
          ease: 'inOutSine',
          onUpdate: () => {
            if (!statusRef.current) return
            let msg: string = STATUS_MESSAGES[0].text
            for (const step of STATUS_MESSAGES) {
              if (counter.value >= step.at) msg = step.text
            }
            statusRef.current.textContent = msg
          },
        },
        160,
      )

      tl.add(
        '[data-loader-content]',
        {
          translateY: [0, -32],
          opacity: [1, 0],
          duration: 280,
          ease: 'inQuad',
          onComplete: safeReveal,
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
        className="flex h-full w-full flex-col items-center justify-center border-b-[4px] border-ink bg-canvas px-6 text-ink"
      >
        <div data-loader-content className="flex w-full max-w-[520px] flex-col items-center text-center">
          <img
            src={monkeyRun}
            alt=""
            width={804}
            height={320}
            draggable={false}
            className="h-auto w-full select-none"
          />
          <p className="mt-3 font-display text-5xl leading-none text-ink uppercase">JULLTWN.</p>
          <p ref={statusRef} className="mt-2 font-mono text-xs text-muted sm:text-sm">
            {STATUS_MESSAGES[0].text}
          </p>
          <div
            aria-hidden="true"
            className="mt-4 h-4 w-[min(100%,20rem)] overflow-hidden rounded-full border-[3px] border-ink bg-paper p-0.5 sm:h-5 sm:w-[min(100%,24rem)]"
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