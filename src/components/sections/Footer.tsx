import { createTimeline, animate, stagger } from 'animejs'
import { Mail } from 'lucide-react'
import monkey from '../../assets/footer-monkey.webp'
import logo from '../../assets/logo-white.svg'
import { SITE } from '../../data/site'
import { useSectionEnter } from '../../hooks/useSectionEnter'
import { drawScribbles, prepareScribbles, startAmbientBob } from '../../utils/motion'

interface FooterProps {
  onNavigateNotFound: () => void
}

const SOCIALS = [
  {
    label: 'GitHub',
    href: 'https://github.com/juliartwn',
    viewBox: '0 0 16 16',
    path: 'M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0016 8c0-4.42-3.58-8-8-8z',
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/julltwn',
    viewBox: '0 0 24 24',
    path: 'M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 2A3.75 3.75 0 0 0 4 7.75v8.5A3.75 3.75 0 0 0 7.75 20h8.5A3.75 3.75 0 0 0 20 16.25v-8.5A3.75 3.75 0 0 0 16.25 4h-8.5Zm4.25 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.25-3.25a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Z',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/',
    viewBox: '0 0 24 24',
    path: 'M2.5 8.5h4.2V22H2.5V8.5ZM4.6 2a2.45 2.45 0 1 1 0 4.9 2.45 2.45 0 0 1 0-4.9ZM9.3 8.5h4v1.85h.06c.56-1 1.92-2.2 3.95-2.2 4.22 0 5 2.78 5 6.4V22h-4.17v-6.62c0-1.58-.03-3.6-2.2-3.6-2.2 0-2.53 1.72-2.53 3.5V22H9.3V8.5Z',
  },
]

/** Tekstur bintik hijau. */
const NOISE = `url("data:image/svg+xml,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n' x='0' y='0' width='100%' height='100%' color-interpolation-filters='sRGB'><feTurbulence type='fractalNoise' baseFrequency='.65' numOctaves='1' seed='7' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .24 0 0 0 0 .81 0 0 0 0 .37 18 0 0 0 -10'/></filter><rect width='160' height='160' filter='url(#n)'/></svg>",
)}")`

/** Bintik yang hanya muncul di area sesuai mask. */
function Grain({ mask, opacity = 0.5 }: { mask: string; opacity?: number }) {
  return (
    <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[inherit]"
      style={{ backgroundImage: NOISE, opacity, maskImage: mask, WebkitMaskImage: mask }} />
  )
}

/** Gumpalan hijau berbintik. */
function Blob({ className, together = false }: { className: string; together?: boolean }) {
  return (
    <span
      data-footer-together={together ? '' : undefined}
      data-footer-blob={!together ? '' : undefined}
      aria-hidden="true"
      className={`pointer-events-none absolute block ${className}`}
    >
      <span className="relative block h-full w-full rounded-[50%] bg-primary/60">
        <Grain mask="linear-gradient(black, black)" opacity={0.9} />
      </span>
    </span>
  )
}

function Plus({ className }: { className: string }) {
  return (
    <span data-plus-in className={`pointer-events-none absolute inline-block h-5 w-5 sm:h-6 sm:w-6 ${className}`}>
      <svg aria-hidden="true" viewBox="0 0 30 30" fill="none" strokeWidth="7" strokeLinecap="round"
        className="h-full w-full stroke-primary">
        <path data-twinkle style={{ transformBox: 'fill-box', transformOrigin: 'center' }} d="M15 5 V25 M5 15 H25" />
      </svg>
    </span>
  )
}

export function Footer({ onNavigateNotFound }: FooterProps) {
  const footerRef = useSectionEnter<HTMLElement>({
    triggerRatio: 0.72,
    onReady: (el) => {
      animate('[data-twinkle]', {
        scale: [0.7, 1.15],
        rotate: [-10, 10],
        duration: 1300,
        delay: stagger(200),
        ease: 'inOutSine',
        loop: true,
        alternate: true,
      })

      startAmbientBob(el)

      for (const node of el.querySelectorAll<HTMLElement | SVGElement>(
        '[data-footer-together], [data-footer-blob], [data-footer-plane], [data-footer-col], [data-footer-bottom], [data-plus-in]',
      )) {
        node.style.opacity = '0'
      }
      prepareScribbles(el)
    },
    onEnter: (el) => {
      const tl = createTimeline()

      // bg hijau, monyet, dan gumpalan bergerak persis bersamaan
      tl.add('[data-footer-together], [data-footer-blob]', {
        opacity: [0, 1],
        translateY: [48, 0],
        duration: 940,
        ease: 'outCubic',
      })

      tl.add(
        '[data-footer-blob]',
        {
          opacity: [0, 1],
          translateY: [48, 0],
          duration: 940,
          ease: 'outBack(1.25)',
        },
        0,
      )

      tl.add(
        '[data-plus-in]',
        {
          opacity: [0, 1],
          scale: [0.35, 1],
          duration: 680,
          delay: stagger(100),
          ease: 'outBack(1.6)',
        },
        220,
      )

      tl.add(
        '[data-footer-plane]',
        {
          opacity: [0, 1],
          translateX: [-42, 0],
          translateY: [26, 0],
          rotate: [-10, 0],
          duration: 920,
          ease: 'outBack(1.25)',
        },
        240,
      )

      tl.add(
        '[data-footer-col]',
        {
          opacity: [0, 1],
          translateY: [28, 0],
          duration: 820,
          delay: stagger(130),
          ease: 'outQuad',
        },
        180,
      )

      tl.add(
        '[data-footer-bottom]',
        {
          opacity: [0, 1],
          translateY: [18, 0],
          duration: 740,
          ease: 'outQuad',
        },
        560,
      )

      drawScribbles(el, { delay: 480, duration: 1150 })
    },
  })

  const socialClass =
    'flex h-10 w-10 items-center justify-center rounded-full border-2 border-on-dark/80 text-on-dark transition-colors hover:border-primary hover:text-primary sm:h-11 sm:w-11'

  return (
    <footer ref={footerRef} className="relative overflow-hidden bg-canvas pt-20 text-on-dark sm:pt-24 md:pt-28">
      {/* Gumpalan hijau atas di belakang lengkungan (muncul bareng monyet) */}
      <Blob together className="top-10 -left-16 h-24 w-32 sm:top-12 sm:h-28 sm:w-40" />
      <Blob together className="top-28 left-8 hidden h-16 w-28 sm:top-32 sm:block" />
      <Blob together className="top-24 -right-10 h-20 w-24 sm:top-28 sm:h-24 sm:w-28" />
      <Plus className="top-12 right-4 sm:top-16 sm:right-3" />

      {/* Monyet mengintip dari balik tepi footer (muncul bareng bg hijau) */}
      <div
        data-footer-together
        className="pointer-events-none absolute top-[34px] right-[4%] z-10 w-[136px] sm:top-[52px] sm:w-[170px] md:top-[29px] md:right-[6%] md:w-[260px]"
      >
        <img
          src={monkey}
          alt="Maskot monyet mengintip dari tepi atas footer"
          draggable={false}
          className="block w-full rotate-[5deg] select-none"
        />
      </div>

      {/* Tepi atas melengkung */}
      <svg data-footer-together aria-hidden="true" viewBox="0 0 1440 80" preserveAspectRatio="none" className="relative block h-14 w-full sm:h-18 md:h-20">
        <path className="fill-ink" d="M0 20 C200 6 380 4 560 4 C900 4 1200 22 1440 54 V81 H0Z" />
      </svg>

      <div data-footer-together className="relative -mt-px bg-ink">
        <Grain mask="linear-gradient(transparent 45%, black)" opacity={0.35} />
        <Blob className="top-1/2 -left-20 h-20 w-28 sm:h-24 sm:w-32 [&>span]:-rotate-45" />
        <Blob className="top-1/2 -right-16 h-24 w-32 sm:h-28 sm:w-40 [&>span]:-rotate-45" />

        {/* Pesawat kertas */}
        <svg
          data-footer-plane
          aria-hidden="true"
          viewBox="0 0 270 210"
          className="pointer-events-none absolute top-6 right-6 hidden w-56 xl:block"
        >
          <g data-bob="7" style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
            <path d="M110 48 C190 45 250 75 242 125 C235 170 175 195 172 165 C170 135 225 140 264 194" fill="none"
              className="stroke-on-dark" strokeWidth="2.5" strokeDasharray="10 9" strokeLinecap="round" />
            <path d="M4 12 L106 3 L65 75 L45 40Z M45 40 L106 3" className="fill-primary stroke-forest" strokeWidth="4" strokeLinejoin="round" />
          </g>
        </svg>
        <Plus className="top-8 right-8" />
        <Plus className="right-32 bottom-28 hidden md:block" />
        <Plus className="top-20 left-4" />

        <div className="relative mx-auto max-w-[1200px] px-5 pt-6 pb-8 sm:px-6 sm:pt-8 sm:pb-10">
          <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:gap-10 md:grid-cols-4 xl:grid-cols-[1.7fr_1fr_1fr_1fr_1fr_0.6fr]">
            <div data-footer-col className="col-span-2 md:col-span-4 xl:col-span-1">
              <a href="#beranda" className="inline-flex items-center justify-center gap-3 sm:gap-4">
                <img src={logo} alt="Logo" className="h-10 w-10 sm:h-13 sm:w-13" />
                <span className="font-display text-3xl uppercase sm:text-4xl">{SITE.brand}</span>
              </a>
              <p className="mt-4 max-w-[24ch] text-base leading-snug sm:mt-5 sm:text-lg">
                Turning ideas into engaging digital experiences.
              </p>
              <svg aria-hidden="true" viewBox="0 0 110 24" fill="none" className="mt-2 w-24 stroke-primary sm:w-28"
                strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
                <path data-scribble d="M4 12 C35 7 70 4 104 6 L28 19 C45 16 60 16 76 17" />
              </svg>
              <ul className="mt-5 flex gap-3 sm:mt-6 sm:gap-4">
                {SOCIALS.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} className={socialClass}>
                      <svg aria-hidden="true" viewBox={s.viewBox} className="h-4.5 w-4.5 fill-current sm:h-5 sm:w-5">
                        <path d={s.path} />
                      </svg>
                    </a>
                  </li>
                ))}
                <li>
                  <a href={`mailto:${SITE.email}`} aria-label="Email" className={socialClass}>
                    <Mail className="h-4.5 w-4.5 sm:h-5 sm:w-5" />
                  </a>
                </li>
              </ul>
            </div>

            {SITE.footer.columns.map((col) => (
              <div data-footer-col key={col.title}>
                <h3 className="font-sans text-sm font-extrabold text-lime uppercase sm:text-base">{col.title}</h3>
                <svg aria-hidden="true" viewBox="0 0 80 10" fill="none" className="mt-1 w-16 stroke-primary sm:w-20"
                  strokeWidth="4" strokeLinecap="round">
                  <path data-scribble d="M3 8 Q35 2 76 3" />
                </svg>
                <ul className="mt-4 flex flex-col gap-2.5 sm:mt-5 sm:gap-3">
                  {col.links.map((link) => {
                    const isExternal = 'external' in link && link.external
                    return (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          target={isExternal ? '_blank' : undefined}
                          rel={isExternal ? 'noreferrer' : undefined}
                          className="text-sm text-on-dark/90 transition-colors duration-150 hover:text-primary md:text-base"
                        >
                          {link.label}
                        </a>
                      </li>
                    )
                  })}
                </ul>
              </div>
            ))}
          </div>

          <div data-footer-bottom className="mt-9 flex flex-col items-start justify-between gap-4 border-t border-lime/60 pt-5 text-xs text-on-dark/70 sm:mt-12 sm:flex-row sm:items-center sm:pt-6 sm:text-sm">
            <p>{SITE.footer.copyright}</p>
            <button
              type="button"
              onClick={onNavigateNotFound}
              className="flex cursor-pointer items-center gap-2 rounded-full border-2 border-lime/70 px-3.5 py-1.5 text-xs text-lime transition-colors hover:bg-lime hover:text-ink sm:px-4 sm:text-sm"
            >
              <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-primary" />
              Pratinjau 404
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
