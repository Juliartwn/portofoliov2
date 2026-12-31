import { SITE } from '../../data/site'
import { HeroArt } from './HeroArt'

interface HeroProps {
  ready?: boolean
}

export function Hero({ ready = true }: HeroProps) {
  return (
    <section
      id="beranda"
      className="relative overflow-x-clip border-ink bg-canvas pt-4 pb-6 sm:pt-6 sm:pb-10 md:pt-8 md:pb-14"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <h1 className="sr-only">{SITE.hero.accessibleHeading}</h1>

        <HeroArt
          ready={ready}
          label={SITE.hero.imageAlt}
          primary={{ href: '#karya', label: SITE.hero.primaryCta }}
          secondary={{ href: '#kontak', label: SITE.hero.secondaryCta }}
        />
      </div>
    </section>
  )
}