import { SITE } from '../../data/site'
import { useFloat } from '../../hooks/useFloat'
import { Button } from '../ui/Button'
import { MonkeyMascot } from '../ui/MonkeyMascot'

export function Closer() {
  const mascotRef = useFloat<HTMLDivElement>(5)

  return (
    <section
      aria-label="Ajakan kolaborasi"
      className="relative overflow-hidden bg-canvas pt-16 pb-12 md:pt-24 md:pb-16"
    >
      <div className="relative mx-auto max-w-[1400px] px-4 text-center">
        <p
          aria-hidden="true"
          className="font-display text-[clamp(4.8rem,18.5vw,16.5rem)] leading-[0.86] tracking-[-0.02em] text-ink uppercase select-none"
        >
          {SITE.closer.giantText}
        </p>

        <div className="relative z-10 mx-auto -mt-10 max-w-xl sm:-mt-16 md:-mt-24">
          <div
            ref={mascotRef}
            className="pointer-events-none mx-auto -mb-6 flex justify-center"
          >
            <MonkeyMascot
              pose="jump"
              className="h-24 w-24 md:h-28 md:w-28"
              title="Maskot monyet melompat di atas spanduk penutup"
            />
          </div>

          <div className="-rotate-2 rounded-lg border-2 border-ink bg-lime px-6 py-5 shadow-panel md:px-8 md:py-6">
            <p className="text-sm font-bold text-ink md:text-base">
              {SITE.closer.bannerText}
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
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
