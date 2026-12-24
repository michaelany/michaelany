import {YouTube as YouTubeIcon} from '@mui/icons-material'

import {publicImg} from '#utils/helpers'
import SevenGlyphsIcon from '#assets/icons/7glyphs.svg?react'
import GitHubIcon from '#assets/icons/github.svg?react'
import LinkedInIcon from '#assets/icons/linkedin.svg?react'
import InstagramIcon from '#assets/icons/instagram.svg?react'
import TelegramIcon from '#assets/icons/telegram.svg?react'
import AirbnbIcon from '#assets/icons/airbnb.svg?react'
import type {ISocialLink, ICompany, TCompanyName} from '#utils/types'

export const MY_NAME = 'Michael Any'

export const COMPANY: Record<TCompanyName, ICompany> = {
  goRentals: {
    title: 'GO Rentals',
    name: 'goRentals',
    image: {
      src: publicImg('companies/gorentals.svg'),
      darkSrc: publicImg('companies/gorentals-dark.svg'),
      width: 248,
    },
    color: 'red',
    href: 'https://gorentals.co.nz',
  },
  sevenGlyphs: {
    title: '7 glyphs',
    name: 'sevenGlyphs',
    image: {
      src: publicImg('companies/7glyphs.svg'),
      darkSrc: publicImg('companies/7glyphs-dark.svg'),
      width: 170,
    },
    color: 'neutral',
    href: 'https://7glyphs.com',
  },
  t1: {
    title: 'T1',
    name: 't1',
    image: {
      src: publicImg('companies/t1.svg'),
      darkSrc: publicImg('companies/t1-dark.svg'),
      width: 92,
    },
    color: 'blue',
    href: 'https://t1.ru',
  },
  everpoint: {
    title: 'Everpoint',
    name: 'everpoint',
    image: {
      src: publicImg('companies/everpoint.svg'),
      darkSrc: publicImg('companies/everpoint-dark.svg'),
      width: 214,
    },
    color: 'grass',
    href: 'https://everpoint.ru',
  },
  mVideo: {
    title: 'M.Video',
    name: 'mVideo',
    image: {src: publicImg('companies/mvideo.svg'), width: 216},
    color: 'red',
    href: 'https://mvideo.ru',
  },
}

export const CONTACT_LINK = {
  gitHub: {
    title: 'GitHub',
    href: 'https://github.com/michaelany',
    Icon: GitHubIcon,
  },
  linkedIn: {
    title: 'LinkedIn',
    href: 'https://linkedin.com/in/michaelany',
    Icon: LinkedInIcon,
  },
  telegram: {
    title: 'Telegram',
    href: 'https://t.me/michaelany',
    Icon: TelegramIcon,
  },
  youTube: {
    title: 'YouTube',
    href: 'https://youtube.com/@michaelany',
    Icon: YouTubeIcon,
  },
  instagram: {
    title: 'Instagram',
    href: 'https://www.instagram.com/anymichael/tagged',
    Icon: InstagramIcon,
  },
  sevenGlyphs: {
    title: `${COMPANY.sevenGlyphs.title} Team`,
    href: 'https://7glyphs.com/agency/team',
    Icon: SevenGlyphsIcon,
  },
  airbnb: {
    title: 'Airbnb',
    href: 'https://www.airbnb.co.nz/users/profile/1496122520349253877',
    Icon: AirbnbIcon,
  },
} satisfies Record<string, ISocialLink>

export const FEATURE = {
  rest: 'REST API',
  socket: 'WebSocket',
  seo: 'SEO',
  mcp: 'MCP',
  ab: 'A/B',
  headlessCms: 'headless CMS',
  pixelPerfect: 'pixel-perfect',
  pwa: 'PWA',
  reduxThunk: 'Redux Thunk',
  reduxToolkit: 'Redux Toolkit',
  appStore: 'App Store',
  googlePlay: 'Google Play',
  ffmpeg: 'FFmpeg',
  nintendoAmiibo: 'Nintendo amiibo',
}
