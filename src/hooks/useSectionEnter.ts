import { useEffect, useRef } from 'react'
import { createScope, type Scope } from 'animejs'

interface UseSectionEnterOptions {
  /** Called immediately when mounted (only when reduced-motion is off) to run ambient loops or stage elements. */
  onReady?: (el: HTMLElement) => void
  /** Called once when the element enters the viewport (or is already visible / scrolled past). */
  onEnter: (el: HTMLElement) => void
  /** IntersectionObserver threshold. Defaults to 0.08. */
  threshold?: number
  /** IntersectionObserver rootMargin. Defaults to '0px 0px -6% 0px'. */
  rootMargin?: string
  /** Optional gate — if false, waits until enabled becomes true before firing onEnter. */
  enabled?: boolean
}

/**
 * Triggers an Anime.js v5 entrance choreography once when a section enters the viewport.
 * Respects `prefers-reduced-motion` and cleans up its scope on unmount.
 */
export function useSectionEnter<T extends HTMLElement>({
  onReady,
  onEnter,
  threshold = 0.08,
  rootMargin = '0px 0px -6% 0px',
  enabled = true,
}: UseSectionEnterOptions) {
  const root = useRef<T>(null)
  const hasEntered = useRef(false)
  const onReadyRef = useRef(onReady)
  const onEnterRef = useRef(onEnter)

  useEffect(() => {
    onReadyRef.current = onReady
    onEnterRef.current = onEnter
  })

  useEffect(() => {
    const el = root.current
    if (!el) return

    let observer: IntersectionObserver | null = null
    let scope: Scope | null = null

    scope = createScope({
      root,
      mediaQueries: { reduceMotion: '(prefers-reduced-motion: reduce)' },
    }).add((self) => {
      if (self?.matches.reduceMotion) return

      onReadyRef.current?.(el)

      if (!enabled) return
      if (hasEntered.current) return

      const trigger = () => {
        if (hasEntered.current) return
        hasEntered.current = true
        observer?.disconnect()
        onEnterRef.current(el)
      }

      // If already in or above the viewport on mount/enable, trigger immediately
      const rect = el.getBoundingClientRect()
      if (rect.top < window.innerHeight * 0.94) {
        trigger()
        return
      }

      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight * 0.92) {
              trigger()
              break
            }
          }
        },
        { threshold, rootMargin },
      )

      observer.observe(el)
    })

    return () => {
      observer?.disconnect()
      scope?.revert()
    }
  }, [enabled, rootMargin, threshold])

  return root
}
