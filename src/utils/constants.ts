import {differenceInYears, format} from 'date-fns'

import {BREAKPOINT, toRem} from '#styles/tokens'
import PROJECT_META from '#data/projectMeta'
import VIDEOS from '#data/videos'
import type {TColor, TPageColor, TProjectFilter, TEffect} from '#utils/types'

export const ROOT = document.getElementById('root')!

export const IS_MOBILE_DEVICE = [
  /Android/i,
  /webOS/i,
  /iPhone/i,
  /iPad/i,
  /iPod/i,
  /BlackBerry/i,
  /Windows Phone/i,
].some(device => navigator.userAgent.match(device))

export const FIRST_WEBSITE_AGE = 13

export const CAREER_START_YEAR = 2016

export const CAREER_START_DATE = new Date(CAREER_START_YEAR, 6)

export const CAREER_START_PARTS = format(CAREER_START_DATE, 'LLLL yyyy')
  .toLowerCase()
  .split(' ')

export const TODAY = new Date()

export const YEARS_OF_EXPERIENCE =
  differenceInYears(TODAY, CAREER_START_DATE) + 1

export const YEARS_OF_RELOCATION =
  differenceInYears(TODAY, CAREER_START_DATE) + 1

export const ROUTE = {
  home: '/',
  about: '/about',
  skills: '/skills',
  experience: '/experience',
  portfolio: '/portfolio',
  blog: '/blog',
  contact: '/contact',
} as const

export const PROJECT_FILTERS: TProjectFilter[] = [
  'all',
  'app',
  'site',
  'landing',
  'admin',
]

export const PATH_COLOR: Partial<Record<string, TPageColor>> = {
  [ROUTE.home]: 'alternate',
  [ROUTE.about]: 'green',
  [ROUTE.skills]: 'blue',
  [ROUTE.experience]: 'violet',
  ...Object.fromEntries(
    Object.entries(PROJECT_META).map(([slug, {color}]) => [
      `${ROUTE.portfolio}/${slug}`,
      color,
    ])
  ),
}

export const PATH_BACKGROUND_COLOR: Partial<Record<string, TColor>> = {
  [ROUTE.portfolio]: 'blue',
  [ROUTE.blog]: 'red',
  [ROUTE.contact]: 'green',
  ...Object.fromEntries(
    VIDEOS.map(({name, color}) => [`${ROUTE.blog}/${name}`, color])
  ),
}

export const QUERY_BREAKPOINT = {
  xs: `(width <= ${toRem(BREAKPOINT.xs)})`,
  sm: `(width <= ${toRem(BREAKPOINT.sm)})`,
  md: `(width <= ${toRem(BREAKPOINT.md)})`,
  lg: `(width <= ${toRem(BREAKPOINT.lg)})`,
}

export const BLANK_LINK_PROPS = {
  target: '_blank',
  rel: 'noopener noreferrer',
}

export const RANDOM_EFFECTS: TEffect[] = ['top', 'right', 'bottom', 'left']

export const IS_NEW_YEAR_MODE = import.meta.env.VITE_NEW_YEAR_MODE === 'true'
