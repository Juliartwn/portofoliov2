import { useEffect, useRef } from 'react'
import { animate, createScope, onScroll } from 'animejs'
import { SITE } from '../../data/site'
import { MonkeyMascot } from '../ui/MonkeyMascot'

interface FooterProps {
  onNavigateNotFound: () => void
}

export function Footer({ onNavigateNotFound }: FooterProps) {
  const footerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const scope = createScope({
      root: footerRef,
      mediaQueries: { reduceMotion: '(prefers-reduced-motion: reduce)' },
    }).add((self) => {
      if (self?.matches.reduceMotion) return
      const el = footerRef.current
      if (!el) return

      animate('[data-footer-peek]', {
        translateY: [54, 0],
        rotate: [8, 0],
        ease: 'linear',
        autoplay: onScroll({
          target: el,
          enter: 'bottom top',
          leave: 'bottom bottom',
          sync: 0.25,
        }),
      })
    })

    return () => {
      scope.revert()
    }
  }, [])

  return (
    <footer ref={footerRef} className="relative overflow-x-clip border-t-2 border-ink bg-ink text-on-dark">
      {/* Peeking monkey mascot along the top-right edge of the footer */}
      <div
        data-footer-peek
        className="pointer-events-none absolute -top-[76px] right-6 hidden sm:block md:-top-[92px] md:right-12"
      >
        <MonkeyMascot
          pose="peek"
          className="h-20 w-20 -rotate-90 md:h-24 md:w-24"
          title="Maskot monyet mengintip dari tepi atas footer"
        />
      </div>

      <div className="mx-auto max-w-[1200px] px-6 pt-16 pb-10">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
          {SITE.footer.columns.map((col) => (
            <div key={col.title}>
              <h3 className="font-sans text-xs font-bold tracking-widest text-lime uppercase">
                {col.title}
              </h3>
              <ul className="mt-4 flex flex-col gap-2.5">
                {col.links.map((link) => {
                  const isExternal = 'external' in link && link.external
                  return (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        target={isExternal ? '_blank' : undefined}
                        rel={isExternal ? 'noreferrer' : undefined}
                        className="text-sm text-on-dark/80 transition-colors duration-150 hover:text-primary"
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

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-on-dark/15 pt-6 text-xs text-on-dark/70 sm:flex-row sm:items-center">
          <p>{SITE.footer.copyright}</p>
          <button
            type="button"
            onClick={onNavigateNotFound}
            className="cursor-pointer font-mono text-xs text-on-dark/80 underline decoration-on-dark/30 underline-offset-4 transition-colors duration-150 hover:text-lime hover:decoration-lime"
          >
            Pratinjau 404
          </button>
        </div>
      </div>
    </footer>
  )
}
