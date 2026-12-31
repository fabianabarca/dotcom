// Motion tokens. Their CSS counterparts are the --motion-* variables in main.css.
export const MOTION = {
  // Durations, in milliseconds
  reveal: 450,
  intro: 650,
  rule: 800,
  // Distance of a rise, in pixels
  rise: 12,
  // Interval between neighbouring elements
  stagger: 60,
  // How long the CSS hold keeps a hard-loaded intro invisible before releasing it on its own
  hold: 1100,
  out: 'outQuint',
  inOut: 'inOutCubic'
} as const
