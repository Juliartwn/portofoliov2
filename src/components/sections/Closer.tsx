import { useEffect, useRef } from 'react'
import { animate, createScope, onScroll } from 'animejs'
import monkeyPeekUp from '../../assets/monkey-peek-up.png'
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

      // Peeking monkey rises from behind the banner edge as you scroll into Closer
      animate('[data-closer-peek]', {
        translateY: ['76%', '0%'],
        rotate: [-4, 0],
        scale: [0.94, 1],
        ease: 'outQuad',
        autoplay: onScroll({
          target: cardEl,
          enter: 'bottom top',
          leave: 'center+=90 center',
          sync: 0.22,
        }),
      })

      // Front fingers fold neatly onto the top border right as the monkey lands
      animate('[data-closer-fingers]', {
        opacity: [0, 1],
        translateY: [-8, 0],
        ease: 'outQuad',
        autoplay: onScroll({
          target: cardEl,
          enter: 'center+=160 center',
          leave: 'center+=90 center',
          sync: 0.18,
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
      className="relative overflow-hidden bg-canvas pt-24 pb-20 md:pt-32 md:pb-24"
    >
      <div className="relative mx-auto max-w-[1400px] px-4 text-center">
        <p
          data-closer-text
          className="font-display text-[clamp(4.8rem,18.5vw,16.5rem)] leading-[0.86] tracking-[-0.02em] text-ink uppercase"
        >
          <span className="relative inline-block">
            {SITE.closer.giantText}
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
              {SITE.closer.giantText}
            </span>
          </span>
        </p>

        <div data-closer-banner-drift className="relative z-10 mx-auto mt-4 max-w-xl sm:mt-2 md:-mt-4">
          <div data-closer-card className="relative -rotate-3">
            {/* Maskot ngintip dari belakang tepi atas banner (terpotong rapi di garis tepi banner) */}
            <div className="pointer-events-none absolute inset-x-0 bottom-[calc(100%-3px)] z-0 flex h-[170px] items-end justify-center overflow-hidden sm:h-[200px] md:h-[224px]">
              <div
                data-closer-peek
                className="relative -mb-[10.06%] w-[150px] origin-bottom sm:w-[176px] md:w-[200px]"
                style={{ aspectRatio: '560 / 569' }}
              >
                <img
                  src={monkeyPeekUp}
                  alt="Maskot monyet mengintip sambil memegang tepi spanduk penutup"
                  draggable={false}
                  className="block h-full w-full object-contain select-none"
                />
              </div>
            </div>

            {/* Banner utama */}
            <div className="relative z-10 rounded-2xl border-[3px] border-ink bg-lime px-5 pt-7 pb-10 shadow-panel md:px-8 md:pt-8 md:pb-11">
              <p className="text-sm font-extrabold text-ink md:text-base">
                {SITE.closer.bannerText}
              </p>

              <div className="absolute inset-x-0 bottom-0 flex translate-y-1/2 items-center justify-center gap-3 md:gap-4 [&>a]:rounded-full [&>a]:border-[3px] [&>a]:whitespace-nowrap [&>a]:uppercase">
                <Button href="#kontak" variant="alt" size="sm">
                  {SITE.closer.primaryCta}
                </Button>
                <Button href="#karya" variant="primary" size="sm">
                  {SITE.closer.secondaryCta}
                </Button>
              </div>
            </div>

            {/* Lapisan ujung jari di depan border atas banner */}
            <div
              data-closer-fingers
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 z-20 flex justify-center"
            >
              <div
                className="relative w-[150px] -translate-y-[89.94%] sm:w-[176px] md:w-[200px]"
                style={{ aspectRatio: '560 / 569' }}
              >
                <img
                  src={monkeyPeekUp}
                  alt=""
                  draggable={false}
                  className="block h-full w-full object-contain select-none"
                  style={{ clipPath: 'inset(89.5% 0 0 0)' }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}