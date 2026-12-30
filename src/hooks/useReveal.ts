import { useEffect, useRef } from 'react'
import { animate, createScope, onScroll, stagger } from 'animejs'

export function useReveal<T extends HTMLElement>() {
  const root = useRef<T>(null)

  useEffect(() => {
    const scope = createScope({
      root,
      mediaQueries: { reduceMotion: '(prefers-reduced-motion: reduce)' },
    }).add((self) => {
      if (self?.matches.reduceMotion) return

      const el = root.current
      if (!el) return

      if (el.getBoundingClientRect().top < window.innerHeight * 0.94) return

      const targets = el.querySelectorAll<HTMLElement>('[data-reveal]')
      if (targets.length === 0) return

      animate(targets, {
        opacity: [0, 1],
        translateY: [20, 0],
        duration: 500,
        delay: stagger(80),
        ease: 'outQuad',
        autoplay: onScroll({
          target: el,
          enter: 'bottom-=40 top',
        }),
      })
    })

    const handleScroll = () => {
      const el = root.current
      if (!el) return
      if (el.getBoundingClientRect().bottom < window.innerHeight * 0.92) {
        for (const node of el.querySelectorAll<HTMLElement>('[data-reveal]')) {
          node.style.opacity = '1'
          node.style.transform = 'none'
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
      scope.revert()
    }
  }, [])

  return root
}
