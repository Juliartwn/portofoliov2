import { useEffect, useRef } from 'react'
import { createScope, type Scope } from 'animejs'
import { observeOnScreen } from '../utils/motion'

interface UseSectionEnterOptions {
  /** Called immediately when mounted (only when reduced-motion is off) to run ambient loops or stage elements. */
  onReady?: (el: HTMLElement) => void
  /** Called once when the element reaches the trigger line in the viewport. */
  onEnter: (el: HTMLElement) => void
  /** Viewport height ratio (0 = top, 1 = bottom). Defaults to 0.62 (middle of screen). */
  triggerRatio?: number
  /** Optional gate — if false, waits until enabled becomes true before firing onEnter. */
  enabled?: boolean
}

/**
 * Triggers an Anime.js v5 entrance choreography once when a section enters the middle of the screen.
 * Respects `prefers-reduced-motion`, includes a bottom-of-page safety net, and cleans up on unmount.
 */
export function useSectionEnter<T extends HTMLElement>({
  onReady,
  onEnter,
  triggerRatio = 0.62,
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

    let stopObserve: (() => void) | null = null
    let scope: Scope | null = null

    scope = createScope({
      root,
      mediaQueries: { reduceMotion: '(prefers-reduced-motion: reduce)' },
    }).add((self) => {
      if (self?.matches.reduceMotion) return

      onReadyRef.current?.(el)

      if (!enabled || hasEntered.current) return

      stopObserve = observeOnScreen(
        el,
        () => {
          if (hasEntered.current) return
          hasEntered.current = true
          onEnterRef.current(el)
        },
        { triggerRatio },
      )
    })

    return () => {
      stopObserve?.()
      scope?.revert()
    }
  }, [enabled, triggerRatio])

  return root
}
