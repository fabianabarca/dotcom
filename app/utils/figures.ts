import { createTimeline, stagger, svg } from 'animejs'

// Choreography of the two figures. Each function returns a paused timeline, and creating it puts
// the figure in its starting state, so call it only when that change cannot be seen.

function parts(figure: Element, attribute: string) {
  return (name: string) => [...figure.querySelectorAll(`[${attribute}~="${name}"]`)]
}

/**
 * Fig. 01. The second form starts where the first form's twin would sit and turns 45° into
 * place along the drawn arc; the measurements follow.
 */
export function constructMonogram(figure: Element) {
  const part = parts(figure, 'data-mono')
  const arc = svg.createDrawable(part('arc'))
  const dimensions = svg.createDrawable(part('dimension'))

  return createTimeline({ autoplay: false, defaults: { ease: MOTION.inOut } })
    .add(part('ghost'), { opacity: [0, 1], duration: 300, ease: 'outQuad' }, 0)
    .add(part('turn'), { rotate: [-45, 0], duration: 800 }, 60)
    .add(arc, { draw: ['0 0', '0 1'], duration: 800 }, 60)
    .add(dimensions, { draw: ['0 0', '0 1'], duration: 420, delay: stagger(80) }, 700)
    .add(part('note'), { opacity: [0, 1], duration: 280, ease: 'outQuad', delay: stagger(60) }, 820)
}

/**
 * Fig. 02. The signal is drawn in the order it travels: input, summing junction, system,
 * output, then the feedback path back to the junction. Each node appears after the line
 * that reaches it.
 */
export function drawFeedback(figure: Element) {
  const part = parts(figure, 'data-loop')
  const line = (name: string) => svg.createDrawable(part(name))
  const lines = {
    input: line('input'),
    junction: line('junction'),
    error: line('error'),
    system: line('system'),
    output: line('output'),
    tap: line('tap'),
    feedback: line('feedback'),
    back: line('back')
  }

  const timeline = createTimeline({ autoplay: false, defaults: { ease: 'linear' } })
  const draw = (name: keyof typeof lines, at: number, duration: number, ease = 'linear') =>
    timeline.add(lines[name], { draw: ['0 0', '0 1'], duration, ease }, at)
  const mark = (name: string, at: number) =>
    timeline.add(figure.querySelectorAll(`[data-loop-mark~="${name}"]`), { opacity: [0, 1], duration: 160, ease: 'outQuad' }, at)

  mark('x', 0)
  draw('input', 0, 140)
  mark('input', 110)
  draw('junction', 130, 180, 'inOutQuad')
  mark('junction', 250)
  mark('e', 290)
  draw('error', 290, 110)
  mark('error', 370)
  draw('system', 390, 210, 'inOutQuad')
  mark('system', 500)
  draw('output', 580, 200)
  mark('node', 660)
  mark('y', 700)
  mark('output', 750)
  // The feedback path leaves the output where the signal has just passed.
  draw('tap', 680, 190)
  mark('tap', 850)
  draw('feedback', 860, 170, 'inOutQuad')
  mark('feedback', 950)
  draw('back', 1010, 190)
  mark('back', 1180)
  mark('minus', 1200)

  return timeline
}
