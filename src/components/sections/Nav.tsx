import { useEffect, useRef, useState } from 'react'
import { animate, createScope } from 'animejs'
import { Menu, X } from 'lucide-react'
import { SITE } from '../../data/site'
import { useActiveSection } from '../../hooks/useActiveSection'
import { Button } from '../ui/Button'

const SECTION_IDS = SITE.nav.map((item) => item.id)

interface NavProps {
  ready?: boolean
}

export function Nav({ ready = true }: NavProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const activeId = useActiveSection(SECTION_IDS)
  const headerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!ready) return
    const scope = createScope({
      root: headerRef,
      mediaQueries: { reduceMotion: '(prefers-reduced-motion: reduce)' },
    }).add((self) => {
      if (self?.matches.reduceMotion) return
      animate('[data-nav-inner]', {
        opacity: [0, 1],
        translateY: [-14, 0],
        duration: 460,
        ease: 'outQuad',
      })
    })
    return () => {
      scope.revert()
    }
  }, [ready])

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <header ref={headerRef} className="sticky top-0 z-[100] border-b-2 border-ink bg-canvas/95 backdrop-blur-sm">
      <div data-nav-inner className="mx-auto flex h-14 max-w-[1200px] items-center justify-between gap-3 px-4 sm:h-16 sm:gap-4 sm:px-6">
        <a
          href="#beranda"
          className="inline-flex items-center gap-2 font-display text-lg tracking-wide text-ink uppercase transition-opacity duration-150 hover:opacity-80 sm:text-xl"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-7 w-7 items-center justify-center rounded-[8px] border-2 border-ink bg-primary font-display text-base leading-none text-ink"
          >
            J
          </span>
          <span>{SITE.brand}</span>
        </a>

        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-6 lg:flex"
        >
          {SITE.nav.map((item) => {
            const isActive = activeId === item.id
            return (
              <a
                key={item.id}
                href={item.href}
                className={`relative py-1 text-xs font-bold tracking-wider uppercase transition-colors duration-150 ${
                  isActive ? 'text-ink' : 'text-muted hover:text-ink'
                }`}
              >
                {item.label}
                {isActive ? (
                  <span
                    aria-hidden="true"
                    className="absolute right-0 -bottom-0.5 left-0 h-[3px] rounded-full bg-primary"
                  />
                ) : null}
              </a>
            )
          })}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <a
            href="#kontak"
            className="text-xs font-bold tracking-wider text-ink uppercase underline decoration-2 underline-offset-4 transition-colors duration-150 hover:text-forest"
          >
            Sapa dulu
          </a>
          <Button href="#kontak" size="sm">
            Rekrut saya
          </Button>
        </div>

        <button
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] border-2 border-ink bg-paper text-ink shadow-card transition-transform duration-150 active:translate-x-[2px] active:translate-y-[2px] lg:hidden"
        >
          {menuOpen ? (
            <X className="h-5 w-5" strokeWidth={2} />
          ) : (
            <Menu className="h-5 w-5" strokeWidth={2} />
          )}
        </button>
      </div>

      {menuOpen ? (
        <nav
          id="mobile-nav"
          aria-label="Navigasi mobile"
          className="border-t-2 border-ink bg-canvas px-4 py-4 sm:px-6 lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {SITE.nav.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`flex min-h-11 items-center rounded-[10px] px-3 text-sm font-bold tracking-wide uppercase transition-colors duration-150 ${
                    activeId === item.id
                      ? 'border-2 border-ink bg-lime text-ink'
                      : 'text-ink hover:bg-paper'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-col gap-2.5 border-t-2 border-ink/15 pt-4">
            <Button
              href="#kontak"
              variant="alt"
              className="w-full"
              onClick={() => setMenuOpen(false)}
            >
              Sapa dulu
            </Button>
            <Button
              href="#kontak"
              className="w-full"
              onClick={() => setMenuOpen(false)}
            >
              Rekrut saya
            </Button>
          </div>
        </nav>
      ) : null}
    </header>
  )
}
