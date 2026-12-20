import type {ReactElement} from 'react'
import {Link} from 'react-router-dom'
import {useTranslation} from 'react-i18next'
import {getHours} from 'date-fns'
import {Button, useMediaQuery} from '@mui/material'
import {
  WidgetsRounded as WidgetsIcon,
  MailRounded as MailIcon,
  SmartDisplayRounded as SmartDisplayIcon,
} from '@mui/icons-material'

import './Greeting.scss'
import frontendImg from '#assets/images/frontend.svg'
import youtubeImg from '#assets/images/youtube.svg'
import meImg from '#assets/images/me.webp'
import me2xImg from '#assets/images/me@2x.webp'
import meMdImg from '#assets/images/me_md.webp'
import meMd2xImg from '#assets/images/me_md@2x.webp'
import meXsImg from '#assets/images/me_xs.webp'
import meXs2xImg from '#assets/images/me_xs@2x.webp'
import meSantaImg from '#assets/images/me-santa.webp'
import meSanta2xImg from '#assets/images/me-santa@2x.webp'
import meSantaMdImg from '#assets/images/me-santa_md.webp'
import meSantaMd2xImg from '#assets/images/me-santa_md@2x.webp'
import meSantaXsImg from '#assets/images/me-santa_xs.webp'
import meSantaXs2xImg from '#assets/images/me-santa_xs@2x.webp'
import {Section} from '#components/common'
import HelloIcon from '#assets/images/hello.svg?react'
import {CONTACT_LINK, MY_NAME} from '#data/common'
import {
  ROUTE,
  QUERY_BREAKPOINT,
  BLANK_LINK_PROPS,
  IS_NEW_YEAR_MODE,
} from '#utils/constants'
import type EN from '#translations/en'

export default function Greeting(): ReactElement {
  const {t} = useTranslation()
  const xs = useMediaQuery(QUERY_BREAKPOINT.xs)
  const links = xs ? mobileLinks : desktopLinks

  return (
    <Section centeredContent className="Greeting">
      <p className="Greeting-Text Greeting-Hello Title">
        {t(`home.hi.${getDayTime()}`)}
        !<wbr />
        <span className="Greeting-IconWrapper">
          <HelloIcon className="Greeting-Icon" />
        </span>
      </p>
      <h1 className="Greeting-Text Greeting-Name Title">
        <span className="Greeting-Neutral">{t('home.iam')}</span>{' '}
        <strong>{firstName}</strong>{' '}
        <span className="Greeting-Surname">
          <strong>{lastName}</strong>
          <span className="Greeting-Neutral">,</span>
        </span>
      </h1>
      <p className="Greeting-Text Greeting-Occupation Title">
        <strong className="Greeting-Word">
          {t('home.occupation.part1')}
          <Link
            className="Greeting-Badge Greeting-Badge_first"
            to={ROUTE.skills}
          >
            <img
              className="Greeting-BadgeImg"
              width={60}
              height={68}
              src={frontendImg}
              alt="Frontend"
            />
          </Link>
        </strong>
        <br />
        <strong>{t('home.occupation.part2')}</strong>{' '}
        <span className="Greeting-Subtext">&&</span>
        <br />
        <strong className="Greeting-Word">
          {t('home.occupation.part3')}
          <a
            {...BLANK_LINK_PROPS}
            className="Greeting-Badge Greeting-Badge_second"
            href={CONTACT_LINK.youTube.href}
          >
            <img
              className="Greeting-BadgeImg"
              width={65}
              height={46}
              src={youtubeImg}
              alt={CONTACT_LINK.youTube.title}
            />
          </a>
        </strong>
      </p>
      <div className="Greeting-Actions Actions">
        {links.map(({Icon, ...link}) => (
          <Button
            key={link.key}
            className={`Greeting-Button Button Button_color_${link.color}`}
            component={Link}
            to={ROUTE[link.key]}
            size="large"
            endIcon={<Icon />}
          >
            {t(`title.${link.key}`)}
          </Button>
        ))}
      </div>
      <picture>
        <source width={180} media={QUERY_BREAKPOINT.xs} {...photo.xs} />
        <source width={320} media={QUERY_BREAKPOINT.lg} {...photo.md} />
        <img
          className="Greeting-Photo"
          width={478}
          {...photo.desktop}
          alt={MY_NAME}
          loading="lazy"
        />
      </picture>
    </Section>
  )
}

const getDayTime = (): keyof typeof EN.home.hi => {
  const hours = getHours(new Date())
  if (hours >= 0 && hours < 6) return 'night'
  if (hours >= 6 && hours < 12) return 'morning'
  if (hours >= 12 && hours < 18) return 'afternoon'
  return 'evening'
}

const [firstName, lastName] = MY_NAME.split(' ')

const photo = IS_NEW_YEAR_MODE
  ? {
      xs: {height: 258, srcSet: `${meSantaXsImg}, ${meSantaXs2xImg} 2x`},
      md: {height: 459, srcSet: `${meSantaMdImg}, ${meSantaMd2xImg} 2x`},
      desktop: {height: 684, src: meSantaImg, srcSet: `${meSanta2xImg} 2x`},
    }
  : {
      xs: {height: 245, srcSet: `${meXsImg}, ${meXs2xImg} 2x`},
      md: {height: 435, srcSet: `${meMdImg}, ${meMd2xImg} 2x`},
      desktop: {height: 650, src: meImg, srcSet: `${me2xImg} 2x`},
    }

const portfolio = {key: 'portfolio', color: 'blue', Icon: WidgetsIcon} as const
const contact = {key: 'contact', color: 'green', Icon: MailIcon} as const
const blog = {key: 'blog', color: 'red', Icon: SmartDisplayIcon} as const
const desktopLinks = [portfolio, contact, blog]
const mobileLinks = [portfolio, blog, contact]
