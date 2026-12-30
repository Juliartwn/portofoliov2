import { SITE } from '../../data/site'
import { Button } from '../ui/Button'
import { MonkeyMascot } from '../ui/MonkeyMascot'

/** Tekstur bintik: noise SVG kecil yang diulang sebagai background. */
const NOISE = `url("data:image/svg+xml,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n' x='0' y='0' width='100%' height='100%' color-interpolation-filters='sRGB'><feTurbulence type='fractalNoise' baseFrequency='.65' numOctaves='1' seed='7' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .24 0 0 0 0 .81 0 0 0 0 .37 18 0 0 0 -10'/></filter><rect width='160' height='160' filter='url(#n)'/></svg>",
)}")`

const FADE = 'linear-gradient(transparent 45%, black 90%)'

export function Closer() {
  return (
    <section
      aria-label="Ajakan kolaborasi"
      className="relative overflow-hidden bg-canvas pt-16 pb-16 md:pt-24 md:pb-20"
    >
      <div className="relative mx-auto max-w-[1400px] px-4 text-center">
        <p
          aria-hidden="true"
          className="font-display text-[clamp(4.8rem,18.5vw,16.5rem)] leading-[0.86] tracking-[-0.02em] text-ink uppercase select-none"
        >
          <span className="relative inline-block">
            {SITE.closer.giantText}
            {/* Bintik di bagian bawah huruf */}
            <span
              className="pointer-events-none absolute inset-0"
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

        <div className="relative z-10 mx-auto -mt-10 max-w-xl sm:-mt-16 md:-mt-24">
          {/* Maskot ada di belakang card */}
          <div className="pointer-events-none relative z-0 -mb-8 flex justify-center md:-mb-10">
            <MonkeyMascot
              pose="jump"
              className="h-24 w-24 md:h-28 md:w-28"
              title="Maskot monyet mengintip dari balik spanduk penutup"
            />
          </div>

          <div className="relative z-10 -rotate-3 rounded-2xl border-[3px] border-ink bg-lime px-5 pt-5 pb-9 shadow-panel md:px-8 md:pt-6 md:pb-10">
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
        </div>
      </div>
    </section>
  )
}