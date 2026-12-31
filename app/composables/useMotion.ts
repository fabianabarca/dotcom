import { createScope, createTimeline, onScroll, stagger } from 'animejs'
import type { AnimationParams, Scope, ScrollObserver, Timeline } from 'animejs'

/**
 * The motion system. See docs/motion.md.
 *
 * Nothing is hidden by a stylesheet waiting for this module. An animation created here renders
 * its starting values at once, so an element is only given a starting state together with the
 * animation that undoes it, and only if it is off-screen or held by the short CSS guard of a
 * hard load (see `intro-hold` in main.css).
 */

export type MotionKind = 'rise' | 'fade' | 'rule'

function tween(kind: MotionKind): AnimationParams {
  if (kind === 'rule') return { scaleX: [0, 1], duration: MOTION.rule, ease: MOTION.inOut }
  if (kind === 'fade') return { opacity: [0, 1], duration: MOTION.reveal, ease: 'outQuad' }
  return { opacity: [0, 1], y: [MOTION.rise, 0], duration: MOTION.reveal, ease: MOTION.out }
}

function kindOf(value: string | undefined): MotionKind {
  return value === 'fade' || value === 'rule' ? value : 'rise'
}

export function motionAllowed() {
  return import.meta.client && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function inViewport(element: Element) {
  const rect = element.getBoundingClientRect()
  return rect.bottom > 0 && rect.top < window.innerHeight
}

/** At least half of the element's height is on screen. */
export function mostlyVisible(element: Element) {
  const rect = element.getBoundingClientRect()
  const visible = Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0)
  return visible >= rect.height / 2
}

/** From here on this module owns every initial state, so the CSS hold of the hard load ends. */
function takeOver() {
  const { dataset } = document.documentElement
  if (dataset.motion === 'pending') dataset.motion = 'ready'
}

/** True while the CSS hold still keeps a hard-loaded element invisible. */
function isHeld(element: Element) {
  return element.getAnimations().some(animation =>
    animation instanceof CSSAnimation
    && animation.animationName === 'intro-hold'
    && Number(animation.currentTime) < MOTION.hold - 50
  )
}

/**
 * Runs `play` once, when the top of `target` has come `inset` of the viewport height into view.
 * At the end of the page that line may be out of reach, so being there counts as well.
 */
export function onFirstEnter(target: Element, play: () => void, inset = 0.05) {
  let played = false

  function check(observer: ScrollObserver) {
    if (played) return
    const reached = target.getBoundingClientRect().top <= window.innerHeight * (1 - inset)
    const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
    if (!reached && !atEnd) return
    played = true
    play()
    requestAnimationFrame(() => observer.revert())
  }

  return onScroll({ target: target as HTMLElement, onEnter: check, onUpdate: check })
}

function clearInline(elements: Iterable<Element>) {
  for (const element of elements) {
    const { style } = element as HTMLElement
    style.removeProperty('opacity')
    style.removeProperty('transform')
  }
}

/**
 * Scroll-bound motion is prepared a moment after mounting, once layout and the scroll position of
 * a navigation have settled. Only off-screen elements are touched, so the wait cannot be seen.
 */
function afterSettling(callback: () => void) {
  return setTimeout(callback, 150)
}

const introsPlayed = new Set<string>()

export interface IntroTools {
  timeline: Timeline
  /** False when this intro already ran during the visit; use it to leave out one-time flourishes. */
  first: boolean
  /** Adds the elements marked `data-intro="name"` to the timeline at `at` milliseconds. */
  add: (name: string, kind: MotionKind, at: number, options?: { duration?: number, stagger?: number }) => void
}

/**
 * One coordinated timeline for the elements a visitor sees on arrival.
 * On a hard load it only runs if it can take over before the CSS hold releases the content.
 */
export function useIntro(target: Readonly<Ref<HTMLElement | null>>, id: string, compose: (tools: IntroTools) => void) {
  let scope: Scope | undefined

  onMounted(() => {
    const root = target.value
    if (!root || !motionAllowed()) return

    const marked = root.querySelector('[data-intro]')
    const hardLoad = document.documentElement.dataset.motion === 'pending'
    if (!marked || (hardLoad && !isHeld(marked))) {
      takeOver()
      return
    }

    const first = !introsPlayed.has(id)
    introsPlayed.add(id)

    scope = createScope({ root }).add(() => {
      const animated: Element[] = []
      const timeline = createTimeline({
        autoplay: false,
        onComplete: () => clearInline(animated)
      })

      compose({
        timeline,
        first,
        add(name, kind, at, options = {}) {
          const elements = [...root.querySelectorAll(`[data-intro~="${name}"]`)]
          if (!elements.length) return
          animated.push(...elements)
          timeline.add(elements, {
            ...tween(kind),
            ...(options.duration ? { duration: options.duration } : {}),
            ...(options.stagger ? { delay: stagger(options.stagger) } : {})
          }, at)
        }
      })

      takeOver()
      timeline.play()
    })
  })

  onBeforeUnmount(() => scope?.revert())
}

/** Staggers the units that enter the viewport during the same frame, in document order. */
function createBatch() {
  let queue: { element: Element, play: (delay: number) => void }[] = []

  function flush() {
    const entries = queue.sort((a, b) =>
      a.element.compareDocumentPosition(b.element) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1
    )
    queue = []
    entries.forEach((entry, index) => entry.play(Math.min(index, 5) * MOTION.stagger))
  }

  return (element: Element, play: (delay: number) => void) => {
    if (!queue.length) requestAnimationFrame(flush)
    queue.push({ element, play })
  }
}

/**
 * Scroll reveals for the `data-reveal` units inside `target`.
 * A unit animates as a whole, or, when it contains `data-reveal-part` elements, part by part.
 * Units already on screen are left alone.
 */
export function useReveal(target: Readonly<Ref<HTMLElement | null>>) {
  let scope: Scope | undefined
  let settled: ReturnType<typeof setTimeout> | undefined

  const timeouts = new Set<ReturnType<typeof setTimeout>>()

  function bind(root: HTMLElement) {
    const enqueue = createBatch()

    root.querySelectorAll<HTMLElement>('[data-reveal]').forEach((unit) => {
      if (inViewport(unit)) return

      const parts = [...unit.querySelectorAll<HTMLElement>('[data-reveal-part]')]
      const pieces: [HTMLElement, MotionKind][] = parts.length
        ? parts.map(part => [part, kindOf(part.dataset.revealPart)])
        : [[unit, kindOf(unit.dataset.reveal)]]

      // Creating the paused timeline is what hides the pieces; reverting it restores their own styles.
      const timeline = createTimeline({ autoplay: false, onComplete: self => self.revert() })
      pieces.forEach(([element, kind], index) => timeline.add(element, tween(kind), index * MOTION.stagger * 0.75))

      onFirstEnter(unit, () => enqueue(unit, (delay) => {
        const timeout = setTimeout(() => {
          timeouts.delete(timeout)
          timeline.play()
        }, delay)
        timeouts.add(timeout)
      }))
    })
  }

  onMounted(() => {
    if (!motionAllowed()) return
    settled = afterSettling(() => {
      const root = target.value
      if (root) scope = createScope({ root }).add(() => bind(root))
    })
  })

  onBeforeUnmount(() => {
    clearTimeout(settled)
    timeouts.forEach(clearTimeout)
    scope?.revert()
  })
}

/**
 * Plays a figure's timeline the first time the figure scrolls into view.
 * Building the timeline puts the figure in its starting state, so it only happens while the figure is off-screen.
 */
export function useFigure(target: Readonly<Ref<Element | null>>, build: (figure: Element) => Timeline) {
  let scope: Scope | undefined
  let settled: ReturnType<typeof setTimeout> | undefined

  onMounted(() => {
    if (!motionAllowed()) return
    settled = afterSettling(() => {
      const figure = target.value
      if (!figure || inViewport(figure)) return
      scope = createScope({ root: figure as HTMLElement }).add(() => {
        const timeline = build(figure)
        onFirstEnter(figure, () => timeline.play(), 0.2)
      })
    })
  })

  onBeforeUnmount(() => {
    clearTimeout(settled)
    scope?.revert()
  })
}
