import { animate, stagger } from 'animejs'

/**
 * Prepares SVG path elements marked `[data-scribble]` for stroke-drawing animation.
 * Sets `stroke-dasharray` and `stroke-dashoffset` to each path's total length.
 */
export function prepareScribbles(container: ParentNode): SVGPathElement[] {
  const paths = Array.from(container.querySelectorAll<SVGPathElement>('[data-scribble]'))
  for (const path of paths) {
    try {
      const len = path.getTotalLength()
      if (len > 0) {
        path.style.strokeDasharray = `${len}`
        path.style.strokeDashoffset = `${len}`
      }
    } catch {
      // Ignore paths without geometry (e.g. hidden SVGs)
    }
  }
  return paths
}

/**
 * Draws `[data-scribble]` SVG strokes like hand-drawn lines using Anime.js v5.
 */
export function drawScribbles(
  container: ParentNode,
  options: { delay?: number; duration?: number } = {},
) {
  const { delay = 220, duration = 760 } = options
  const paths = prepareScribbles(container)
  const drawable = paths.filter((p) => {
    const val = parseFloat(p.style.strokeDasharray)
    return Number.isFinite(val) && val > 0
  })
  if (drawable.length === 0) return

  animate(drawable, {
    strokeDashoffset: (target) => {
      const len = parseFloat((target as SVGPathElement).style.strokeDasharray) || 0
      return [len, 0]
    },
    duration,
    delay: stagger(140, { start: delay }),
    ease: 'inOutCubic',
  })
}

/**
 * Adds staggered gentle up/down floating motion to elements marked `[data-bob]`.
 * Always place `[data-bob]` on an INNER wrapper separate from entrance transform wrappers
 * so Anime.js v5 entrance and loop animations never cancel each other.
 */
export function startAmbientBob(container: ParentNode) {
  const items = Array.from(container.querySelectorAll<SVGElement | HTMLElement>('[data-bob]'))
  items.forEach((el, idx) => {
    const rawAmp = Number(el.dataset.bob)
    const amp = Number.isFinite(rawAmp) && rawAmp > 0 ? rawAmp : 6
    const dur = 1650 + (idx % 4) * 280
    const rot = idx % 2 === 0 ? 1.8 : -1.8
    const delay = (idx % 5) * 220

    animate(el, {
      translateY: [-amp, amp],
      rotate: [-rot, rot],
      duration: dur,
      delay,
      ease: 'inOutSine',
      loop: true,
      alternate: true,
    })
  })
}

/**
 * Observes a single element and invokes `onEnter` as soon as it appears on screen.
 * Triggers immediately if already in (or scrolled above) the viewport.
 */
export function observeOnScreen(
  target: Element,
  onEnter: () => void,
  options: IntersectionObserverInit = { threshold: 0.04, rootMargin: '0px 0px -2% 0px' },
): IntersectionObserver | null {
  let fired = false
  const run = () => {
    if (fired) return
    fired = true
    onEnter()
  }

  const rect = target.getBoundingClientRect()
  if (rect.top < window.innerHeight * 0.98 && rect.bottom > -20) {
    run()
    return null
  }
  if (rect.top < 0) {
    run()
    return null
  }

  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight * 0.98) {
        observer.disconnect()
        run()
        break
      }
    }
  }, options)

  observer.observe(target)
  return observer
}
