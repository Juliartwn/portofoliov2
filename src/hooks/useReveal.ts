import { useEffect, useRef } from 'react'
import { animate, createScope, stagger } from 'animejs'
import { observeOnScreen } from '../utils/motion'

/**
 * Reveals children marked `[data-reveal]` once when the section enters the middle of the screen.
 * Respects `prefers-reduced-motion` and keeps content visible if JS doesn't run.
 */
export function useReveal<T extends HTMLElement>() {
  const root = useRef<T>(null)

  useEffect(() => {
    const el = root.current
    if (!el) return

    let stopObserve: (() => void) | null = null
    let revealed = false

    const scope = createScope({
      root,
      mediaQueries: { reduceMotion: '(prefers-reduced-motion: reduce)' },
    }).add((self) => {
      if (self?.matches.reduceMotion) return

      const targets = el.querySelectorAll<HTMLElement>('[data-reveal]')
      if (targets.length === 0) return

      const play = () => {
        if (revealed) return
        revealed = true
        animate(targets, {
          opacity: [0, 1],
          translateY: [28, 0],
          duration: 860,
          delay: stagger(140),
          ease: 'outQuad',
        })
      }

      if (el.getBoundingClientRect().top <= window.innerHeight * 0.62) {
        play()
        return
      }

      for (const node of targets) {
        node.style.opacity = '0'
      }

      stopObserve = observeOnScreen(el, play)
    })

    return () => {
      stopObserve?.()
      scope.revert()
    }
  }, [])

  return root
}
