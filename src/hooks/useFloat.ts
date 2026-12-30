import { useEffect, useRef } from 'react'
import { animate, createScope } from 'animejs'

export function useFloat<T extends HTMLElement>(distance = 6) {
  const ref = useRef<T>(null)

  useEffect(() => {
    const scope = createScope({
      root: ref,
      mediaQueries: { reduceMotion: '(prefers-reduced-motion: reduce)' },
    }).add((self) => {
      if (self?.matches.reduceMotion) return

      const el = ref.current
      if (!el) return

      animate(el, {
        translateY: [-distance, distance],
        duration: 1500,
        direction: 'alternate',
        loop: true,
        ease: 'inOutSine',
      })
    })

    return () => {
      scope.revert()
    }
  }, [distance])

  return ref
}
