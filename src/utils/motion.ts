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
  const { delay = 360, duration = 1200 } = options
  const paths = prepareScribbles(container)
  const drawable = paths.filter((p) => {
    const val = parseFloat(p.style.strokeDasharray)
    return Number.isFinite(val) && val > 0
  })
  if (drawable.length === 0) return

  animate(drawable, {
    strokeDashoffset: (target: unknown) => {
      const len = parseFloat((target as SVGPathElement).style.strokeDasharray) || 0
      return [len, 0]
    },
    duration,
    delay: stagger(200, { start: delay }),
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

/** Default trigger ratio: 0.62 = around the middle of the user's viewport. */
const MID_VIEWPORT_RATIO = 0.62

/**
 * Observes a target element and invokes `onEnter` when it reaches the middle
 * of the user's screen (or immediately if already above that line / user hits
 * the bottom of the page so nothing can stay permanently hidden).
 * Returns a cleanup function that removes both IntersectionObserver and scroll listener.
 */
export function observeOnScreen(
  target: Element,
  onEnter: () => void,
  options: { triggerRatio?: number } = {},
): (() => void) | null {
  const ratio = options.triggerRatio ?? MID_VIEWPORT_RATIO
  let fired = false
  let observer: IntersectionObserver | null = null

  const cleanup = () => {
    observer?.disconnect()
    observer = null
    window.removeEventListener('scroll', check)
    window.removeEventListener('resize', check)
  }

  const fire = () => {
    if (fired) return
    fired = true
    cleanup()
    onEnter()
  }

  const check = () => {
    if (fired) return
    const rect = target.getBoundingClientRect()
    const triggerY = window.innerHeight * ratio
    const atBottom =
      window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 48

    if (rect.top <= triggerY || atBottom) {
      fire()
    }
  }

  // Initial check (handles elements already above mid-screen on mount)
  check()
  if (fired) return null

  const bottomMarginPct = Math.round((1 - ratio) * 100)
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight * ratio) {
          fire()
          break
        }
      }
    },
    { threshold: 0.01, rootMargin: `0px 0px -${bottomMarginPct}% 0px` },
  )

  observer.observe(target)
  window.addEventListener('scroll', check, { passive: true })
  window.addEventListener('resize', check, { passive: true })

  return cleanup
}
