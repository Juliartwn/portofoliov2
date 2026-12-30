import { useEffect, useRef } from 'react'
import { animate, createScope, createTimeline, stagger } from 'animejs'

export function useHeroEntrance<T extends HTMLElement>() {
  const root = useRef<T>(null)

  useEffect(() => {
    const scope = createScope({
      root,
      mediaQueries: { reduceMotion: '(prefers-reduced-motion: reduce)' },
    }).add((self) => {
      if (self?.matches.reduceMotion) return

      const el = root.current
      if (!el) return

      const tl = createTimeline()

      const letters = el.querySelectorAll('[data-hero-letter]')
      if (letters.length > 0) {
        tl.add(letters, {
          opacity: [0, 1],
          translateY: [-36, 0],
          duration: 520,
          delay: stagger(42),
          ease: 'outBack(1.8)',
        })
      }

      const heroMeta = el.querySelectorAll('[data-hero-meta]')
      if (heroMeta.length > 0) {
        tl.add(
          heroMeta,
          {
            opacity: [0, 1],
            translateY: [14, 0],
            duration: 420,
            delay: stagger(80),
            ease: 'outQuad',
          },
          240,
        )
      }

      const heroArt = el.querySelector('[data-hero-art]')
      if (heroArt) {
        tl.add(
          heroArt,
          {
            opacity: [0, 1],
            translateY: [28, 0],
            scale: [0.96, 1],
            duration: 580,
            ease: 'outBack(1.4)',
          },
          180,
        )
      }

      // Gentle 3s floating loop on elements marked [data-float]
      const floaters = el.querySelectorAll('[data-float]')
      if (floaters.length > 0) {
        animate(floaters, {
          translateY: [-6, 6],
          duration: 1500,
          direction: 'alternate',
          loop: true,
          ease: 'inOutSine',
        })
      }
    })

    return () => {
      scope.revert()
    }
  }, [])

  return root
}
