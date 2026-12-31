import { useEffect, useRef } from 'react'
import { animate, createScope, onScroll } from 'animejs'
import monkeyPeekBody from '../../assets/monkey-peek-body.png'
import monkeyPeekHands from '../../assets/monkey-peek-hands.png'
import { SITE } from '../../data/site'
import { Button } from '../ui/Button'

/** Tekstur bintik: noise SVG kecil yang diulang sebagai background. */
const NOISE = `url("data:image/svg+xml,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n' x='0' y='0' width='100%' height='100%' color-interpolation-filters='sRGB'><feTurbulence type='fractalNoise' baseFrequency='.65' numOctaves='1' seed='7' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .24 0 0 0 0 .81 0 0 0 0 .37 18 0 0 0 -10'/></filter><rect width='160' height='160' filter='url(#n)'/></svg>",
)}")`

const FADE = 'linear-gradient(transparent 45%, black 90%)'

export function Closer() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const scope = createScope({
      root: sectionRef,
      mediaQueries: { reduceMotion: '(prefers-reduced-motion: reduce)' },
    }).add((self) => {
      if (self?.matches.reduceMotion) return
      const el = sectionRef.current
      if (!el) return

      const cardEl = el.querySelector<HTMLElement>('[data-closer-card]')
      if (!cardEl) return

      // Giant headline subtle vertical drift opposite to the banner
      animate('[data-closer-text]', {
        translateY: [-20, 26],
        ease: 'linear',
        autoplay: onScroll({
          target: el,
          enter: 'bottom top',
          leave: 'top bottom',
          sync: 0.25,
        }),
      })

      // Banner drift as you scroll past (Sentry-style parallax depth)
      animate('[data-closer-banner-drift]', {
        translateY: [28, -12],
        rotate: [1.5, -1],
        ease: 'linear',
        autoplay: onScroll({
          target: el,
          enter: 'bottom top',
          leave: 'center center',
          sync: 0.25,
        }),
      })

      // Peeking monkey body rises from behind the banner edge as you scroll into Closer.
      // Hands stay visible on the banner border at all times so it looks like the monkey
      // grabbed the edge first and pulls itself up to peek over.
      animate('[data-closer-peek]', {
        translateY: ['86%', '0%'],
        rotate: [-4, 0],
        scale: [0.95, 1],
        ease: 'outQuad',
        autoplay: onScroll({
          target: cardEl,
          enter: 'bottom top',
          leave: 'center+=90 center',
          sync: 0.22,
        }),
      })
    })

    return () => {
      scope.revert()
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      aria-label="Ajakan kolaborasi"
      className="relative overflow-x-clip bg-canvas pt-14 pb-12 sm:pt-20 sm:pb-16 md:pt-28 md:pb-20"
    >
      <div className="relative mx-auto max-w-[1400px] px-5 text-center sm:px-6">
        <p
          data-closer-text
          className="font-display text-[clamp(4.2rem,22vw,16.5rem)] leading-[0.86] tracking-[-0.02em] text-ink uppercase sm:text-[clamp(4.8rem,18.5vw,16.5rem)]"
        >
          <span className="relative inline-block">
            <span className="sm:hidden">REKRUT</span>
            <span className="hidden sm:inline">{SITE.closer.giantText}</span>
            {/* Bintik di bagian bawah huruf */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 select-none"
              style={{
                color: 'transparent',
                backgroundImage: NOISE,
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                maskImage: FADE,
                WebkitMaskImage: FADE,
                opacity: 0.75,
              }}
            >
              <span className="sm:hidden">REKRUT</span>
              <span className="hidden sm:inline">{SITE.closer.giantText}</span>
            </span>
          </span>
        </p>

        <div data-closer-banner-drift className="relative z-10 mx-auto mt-6 max-w-xl sm:mt-4 md:-mt-2">
          <div data-closer-card className="relative -rotate-3">
            {/* Layer 1: Karakter monyet terpisah di belakang banner (terpotong rapi di tepi atas kartu) */}
            <div className="pointer-events-none absolute inset-x-0 bottom-[calc(100%-3px)] z-0 flex h-[220px] items-end justify-center overflow-hidden sm:h-[250px] md:h-[280px]">
              <div
                data-closer-peek
                className="relative -mb-[50px] w-[152px] origin-bottom sm:-mb-[56px] sm:w-[172px] md:-mb-[64px] md:w-[192px]"
                style={{ aspectRatio: '520 / 604' }}
              >
                <img
                  src={monkeyPeekBody}
                  alt="Maskot monyet mengintip dari balik spanduk penutup"
                  draggable={false}
                  className="block h-full w-full object-contain select-none"
                />
              </div>
            </div>

            {/* Banner utama */}
            <div className="relative z-10 rounded-2xl border-[3px] border-ink bg-lime px-4 pt-7 pb-9 shadow-panel sm:px-5 sm:pt-8 sm:pb-10 md:px-8 md:pt-9 md:pb-11">
              <p className="text-xs font-extrabold text-ink sm:text-sm md:text-base">
                {SITE.closer.bannerText}
              </p>

              <div className="absolute inset-x-0 bottom-0 flex translate-y-1/2 items-center justify-center gap-2.5 sm:gap-3 md:gap-4 [&>a]:rounded-full [&>a]:border-[3px] [&>a]:whitespace-nowrap [&>a]:uppercase">
                <Button href="#kontak" variant="alt" size="sm">
                  {SITE.closer.primaryCta}
                </Button>
                <Button href="#karya" variant="primary" size="sm">
                  {SITE.closer.secondaryCta}
                </Button>
              </div>
            </div>

            {/* Layer 2: Sepasang tangan penuh selalu tampil di depan tepi atas banner */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 z-20 flex justify-center"
            >
              <div
                className="relative w-[138px] -translate-y-[42%] origin-center sm:w-[156px] md:w-[176px]"
                style={{ aspectRatio: '520 / 143' }}
              >
                <img
                  src={monkeyPeekHands}
                  alt=""
                  draggable={false}
                  className="block h-full w-full object-contain select-none"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}