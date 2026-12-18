import {useTranslation} from 'react-i18next'
import {Link} from 'react-router-dom'
import {Link as MuiLink} from '@mui/material'
import type {ReactElement, ReactNode} from 'react'

import './About.scss'
import {Sections, Info, Tooltip} from '#components/common'
import {ABOUT_FEATURES, COUNTRIES_VISITED} from '#data/about'
import {CONTACT_LINK} from '#data/common'
import {YEARS_OF_EXPERIENCE, ROUTE, BLANK_LINK_PROPS} from '#utils/constants'
import Social from './Social'

interface ICountriesVisitedProps {
  children?: ReactNode
}

type TFeatureKey = (typeof ABOUT_FEATURES)[number]['tKey']

export default function About(): ReactElement {
  return (
    <Sections
      firstSection={
        <Info
          type="about"
          textValues={textValues}
          transComponents={transComponents}
          features={features}
        />
      }
      secondSection={<Social />}
    />
  )
}

const CountriesVisited = ({children}: ICountriesVisitedProps): ReactElement => {
  const {t} = useTranslation()

  return (
    <Tooltip
      slotProps={{
        tooltip: {
          sx: {
            maxWidth: 'none',
          },
        },
      }}
      title={
        <ul className="About-Countries">
          {COUNTRIES_VISITED.map(({key, flag}) => (
            <li key={key}>
              {flag} {t(`about.country.${key}`)}
            </li>
          ))}
        </ul>
      }
      enterDelay={0}
    >
      <MuiLink component="span" className="About-TooltipElement Link">
        {children}
      </MuiLink>
    </Tooltip>
  )
}

const textValues = [YEARS_OF_EXPERIENCE, 'UI/UX', CONTACT_LINK.youTube.title]

const transComponents = [
  <strong />,
  <MuiLink component={Link} className="Link" to={ROUTE.portfolio} />,
  <MuiLink component={Link} className="Link Lowercase" to={ROUTE.blog} />,
  <MuiLink
    {...BLANK_LINK_PROPS}
    className="Link"
    href={CONTACT_LINK.youTube.href}
  />,
]

const featureLinks: Partial<Record<TFeatureKey, ReactElement[]>> = {
  projects: [
    <MuiLink component={Link} className="Link" to={ROUTE.portfolio} />,
  ],
  position: [<MuiLink component={Link} className="Link" to={ROUTE.skills} />],
  experience: [
    <MuiLink component={Link} className="Link" to={ROUTE.experience} />,
  ],
  programming: [<MuiLink component={Link} className="Link" to={ROUTE.blog} />],
  blogger: [
    <MuiLink component={Link} className="Link" to={ROUTE.blog} />,
    <MuiLink
      {...BLANK_LINK_PROPS}
      className="Link"
      href={CONTACT_LINK.youTube.href}
    />,
  ],
  actor: [
    <MuiLink
      component={Link}
      className="Link"
      to={`${ROUTE.blog}/how-i-became-software-engineer`}
    />,
  ],
  geek: [
    <MuiLink
      component={Link}
      className="Link"
      to={`${ROUTE.blog}/my-dreamdesk`}
    />,
  ],
  travel: [<CountriesVisited />],
  love: [
    <MuiLink
      {...BLANK_LINK_PROPS}
      className="Link"
      href="https://instagram.com/kate_watermelon"
    />,
  ],
}

const features = ABOUT_FEATURES.map(item => ({
  ...item,
  links: featureLinks[item.tKey],
}))
