import { useEffect, useRef } from 'react'
import { animate, createScope, stagger } from 'animejs'

/**
 * Reveals children marked `[data-reveal]` once when the section enters the viewport.
 * Respects `prefers-reduced-motion` and keeps content visible if JS doesn't run.
 */
export function useReveal<T extends HTMLElement>() {
  const root = useRef<T>(null)

  useEffect(() => {
    const el = root.current
    if (!el) return

    let observer: IntersectionObserver | null = null
    let revealed = false

    const scope = createScope({
      root,
      mediaQueries: { reduceMotion: '(prefers-reduced-motion: reduce)' },
    }).add((self) => {
      if (self?.matches.reduceMotion) return

      const targets = el.querySelectorAll<HTMLElement>('[data-reveal]')
      if (targets.length === 0) return

      const rect = el.getBoundingClientRect()
      const alreadyVisible = rect.top < window.innerHeight * 0.94

      const play = () => {
        if (revealed) return
        revealed = true
        observer?.disconnect()
        animate(targets, {
          opacity: [0, 1],
          translateY: [24, 0],
          duration: 540,
          delay: stagger(90),
          ease: 'outQuad',
        })
      }

      if (alreadyVisible) {
        play()
        return
      }

      // Stage hidden only after JS confirms we'll observe this section
      for (const node of targets) {
        node.style.opacity = '0'
      }

      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight * 0.94) {
              play()
              break
            }
          }
        },
        { threshold: 0.06, rootMargin: '0px 0px -6% 0px' },
      )

      observer.observe(el)
    })

    return () => {
      observer?.disconnect()
      scope.revert()
    }
  }, [])

  return root
}
