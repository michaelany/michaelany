export const DURATION = {
  shortest: 150,
  shorter: 200,
  short: 250,
  standard: 300,
  medium: 500,
  long: 800,
  longest: 2000,
  lingering: 4000,
  alternate: 20000,
}

export const EASING = {
  inOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
  out: 'cubic-bezier(0, 0, 0.2, 1)',
}

export const BREAKPOINT = {
  xs: 399,
  sm: 599,
  md: 959,
  lg: 1279,
}

export const HTML_FONT_SIZE = 16

export const FONT_SIZE = {
  base: 18,
  small: 16,
}

export const BORDER_RADIUS = 12

export const SIDEBAR_WIDTH = 100

export const toRem = (px: number): string => `${px / HTML_FONT_SIZE}rem`
