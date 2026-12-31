import { createTimeline, stagger } from 'animejs'
import { Mail } from 'lucide-react'
import monkey from '../../assets/footer-monkey.webp'
import { SITE } from '../../data/site'
import { useSectionEnter } from '../../hooks/useSectionEnter'

interface FooterProps {
  onNavigateNotFound: () => void
}

// TODO: ganti dengan alamat profil asli
const SOCIALS = [
  {
    label: 'GitHub',
    href: 'https://github.com/',
    viewBox: '0 0 16 16',
    path: 'M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0016 8c0-4.42-3.58-8-8-8z',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/',
    viewBox: '0 0 24 24',
    path: 'M2.5 8.5h4.2V22H2.5V8.5ZM4.6 2a2.45 2.45 0 1 1 0 4.9 2.45 2.45 0 0 1 0-4.9ZM9.3 8.5h4v1.85h.06c.56-1 1.92-2.2 3.95-2.2 4.22 0 5 2.78 5 6.4V22h-4.17v-6.62c0-1.58-.03-3.6-2.2-3.6-2.2 0-2.53 1.72-2.53 3.5V22H9.3V8.5Z',
  },
  {
    label: 'X',
    href: 'https://x.com/',
    viewBox: '0 0 24 24',
    path: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.451-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z',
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
function Blob({ className }: { className: string }) {
  return (
    <span aria-hidden="true" className={`pointer-events-none absolute block rounded-[50%] bg-primary/60 ${className}`}>
      <Grain mask="linear-gradient(black, black)" opacity={0.9} />
    </span>
  )
}

function Plus({ className }: { className: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 30 30" fill="none" strokeWidth="7" strokeLinecap="round"
      className={`pointer-events-none absolute h-6 w-6 stroke-primary ${className}`}>
      <path d="M15 5 V25 M5 15 H25" />
    </svg>
  )
}

export function Footer({ onNavigateNotFound }: FooterProps) {
  const footerRef = useSectionEnter<HTMLElement>({
    onReady: (el) => {
      for (const node of el.querySelectorAll<HTMLElement>(
        '[data-footer-peek], [data-footer-col], [data-footer-bottom]',
      )) {
        node.style.opacity = '0'
      }
    },
    onEnter: () => {
      const tl = createTimeline()
      tl.add('[data-footer-peek]', {
        opacity: [0, 1],
        translateY: [48, 0],
        duration: 540,
        ease: 'outBack(1.6)',
      })
      tl.add(
        '[data-footer-col]',
        { opacity: [0, 1], translateY: [20, 0], duration: 440, delay: stagger(70), ease: 'outQuad' },
        100,
      )
      tl.add('[data-footer-bottom]', { opacity: [0, 1], translateY: [12, 0], duration: 400, ease: 'outQuad' }, 300)
    },
  })

  const socialClass =
    'flex h-11 w-11 items-center justify-center rounded-full border-2 border-on-dark/80 text-on-dark transition-colors hover:border-primary hover:text-primary'

  return (
    <footer ref={footerRef} className="relative overflow-hidden bg-canvas pt-28 text-on-dark">
      {/* Gumpalan di belakang lengkungan */}
      <Blob className="top-12 -left-16 h-28 w-40" />
      <Blob className="top-32 left-8 h-16 w-28" />
      <Blob className="top-28 -right-10 h-24 w-28" />
      <Plus className="top-16 right-3" />

      {/* Monyet mengintip dari balik tepi footer */}
      <div
        data-footer-peek
        className="pointer-events-none absolute top-[69px] right-[4%] z-10 w-[170px] md:top-[29px] md:right-[6%] md:w-[260px]"
      >
        <img src={monkey} alt="Maskot monyet mengintip dari tepi atas footer" className="block w-full rotate-[5deg]" />
      </div>

      {/* Tepi atas melengkung */}
      <svg aria-hidden="true" viewBox="0 0 1440 80" preserveAspectRatio="none" className="relative block h-20 w-full">
        <path className="fill-ink" d="M0 20 C200 6 380 4 560 4 C900 4 1200 22 1440 54 V81 H0Z" />
      </svg>

      <div className="relative -mt-px bg-ink">
        <Grain mask="linear-gradient(transparent 45%, black)" opacity={0.35} />
        <Blob className="top-1/2 -left-20 h-24 w-32 -rotate-45" />
        <Blob className="top-1/2 -right-16 h-28 w-40 -rotate-45" />

        {/* Pesawat kertas */}
        <svg aria-hidden="true" viewBox="0 0 270 210" className="pointer-events-none absolute top-6 right-6 hidden w-56 xl:block">
          <path d="M110 48 C190 45 250 75 242 125 C235 170 175 195 172 165 C170 135 225 140 264 194" fill="none"
            className="stroke-on-dark" strokeWidth="2.5" strokeDasharray="10 9" strokeLinecap="round" />
          <path d="M4 12 L106 3 L65 75 L45 40Z M45 40 L106 3" className="fill-primary stroke-forest" strokeWidth="4" strokeLinejoin="round" />
        </svg>
        <Plus className="top-8 right-8" />
        <Plus className="right-32 bottom-28 hidden md:block" />
        <Plus className="top-20 left-4" />

        <div className="relative mx-auto max-w-[1200px] px-6 pt-8 pb-10">
          <div className="grid grid-cols-2 gap-10 md:grid-cols-4 xl:grid-cols-[1.7fr_1fr_1fr_1fr_1fr_0.6fr]">
            <div data-footer-col className="col-span-2 md:col-span-4 xl:col-span-1">
              <a href="#beranda" className="flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary font-display text-3xl text-ink">J</span>
                <span className="font-display text-4xl uppercase">JULLTWN</span>
              </a>
              <p className="mt-5 max-w-[22ch] text-lg leading-snug">Turning ideas into engaging digital experiences.</p>
              <svg aria-hidden="true" viewBox="0 0 110 24" fill="none" className="mt-2 w-28 stroke-primary"
                strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 12 C35 7 70 4 104 6 L28 19 C45 16 60 16 76 17" />
              </svg>
              <ul className="mt-6 flex gap-4">
                {SOCIALS.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} className={socialClass}>
                      <svg aria-hidden="true" viewBox={s.viewBox} className="h-5 w-5 fill-current">
                        <path d={s.path} />
                      </svg>
                    </a>
                  </li>
                ))}
                <li>
                  <a href={`mailto:${SITE.email}`} aria-label="Email" className={socialClass}>
                    <Mail className="h-5 w-5" />
                  </a>
                </li>
              </ul>
            </div>

            {SITE.footer.columns.map((col) => (
              <div data-footer-col key={col.title}>
                <h3 className="font-sans text-base font-extrabold text-lime uppercase">{col.title}</h3>
                <svg aria-hidden="true" viewBox="0 0 80 10" fill="none" className="mt-1 w-20 stroke-primary"
                  strokeWidth="4" strokeLinecap="round">
                  <path d="M3 8 Q35 2 76 3" />
                </svg>
                <ul className="mt-5 flex flex-col gap-3">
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

          <div data-footer-bottom className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-lime/60 pt-6 text-sm text-on-dark/70 sm:flex-row sm:items-center">
            <p>{SITE.footer.copyright}</p>
            <button
              type="button"
              onClick={onNavigateNotFound}
              className="flex cursor-pointer items-center gap-2 rounded-full border-2 border-lime/70 px-4 py-1.5 text-sm text-lime transition-colors hover:bg-lime hover:text-ink"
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