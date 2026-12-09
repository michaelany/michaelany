import {useTranslation} from 'react-i18next'
import {matchPath, NavLink, useLocation} from 'react-router-dom'
import {Button, SvgIcon, Tab, Tabs} from '@mui/material'
import {
  ArrowBackRounded as ArrowBackIcon,
  HomeRounded as HomeIcon,
  PersonRounded as PersonIcon,
  BuildRounded as BuildIcon,
  WorkRounded as WorkIcon,
  WidgetsRounded as WidgetsIcon,
  SmartDisplayRounded as SmartDisplayIcon,
  MailRounded as MailIcon,
} from '@mui/icons-material'
import type {ComponentProps, CSSProperties} from 'react'

import './Navigation.scss'
import {ROUTE} from '#utils/constants'
import LanguageButton from './LanguageButton'
import Tooltip from './Tooltip'
import type {TRoute} from '#utils/types'

interface INavigationProps {
  onClose?: () => void
}

interface INavLink {
  tKey: string
  to: TRoute
  Icon: typeof SvgIcon
}

interface INavigationTabProps {
  value: TRoute
  title: string
  Icon: typeof SvgIcon
  onClick?: () => void
}

export default function Navigation({onClose}: INavigationProps) {
  const {t} = useTranslation()
  const {pathname} = useLocation()

  const activeLink = navLinks.find(({to}) =>
    matchPath({path: to, end: to === ROUTE.home}, pathname)
  )

  return (
    <nav className="Navigation">
      {onClose && (
        <>
          <Button
            className="Navigation-Button Colorful"
            fullWidth
            aria-label="Hide"
            onClick={onClose}
          >
            <ArrowBackIcon fontSize="inherit" />
          </Button>
          <hr className="Navigation-Divider" />
        </>
      )}
      <Tabs
        orientation="vertical"
        variant="standard"
        value={activeLink?.to ?? false}
        aria-label={t('title.navigation')}
        slots={{indicator: NavigationIndicator}}
      >
        {navLinks.map(({to, tKey, Icon}) => (
          <NavigationTab
            key={to}
            value={to}
            title={t(`title.${tKey}`)}
            Icon={Icon}
            onClick={onClose}
          />
        ))}
      </Tabs>
      <hr className="Navigation-Divider" />
      <LanguageButton />
    </nav>
  )
}

const NavigationTab = ({title, Icon, ...props}: INavigationTabProps) => (
  <Tooltip title={title} placement="right">
    <Tab
      {...props}
      className="Navigation-Button"
      component={NavLink}
      nativeButton={false}
      to={props.value}
      icon={<Icon fontSize="inherit" />}
      aria-label={title}
    />
  </Tooltip>
)

const NavigationIndicator = ({style}: ComponentProps<'span'>) => {
  const {top, height} = style ?? {}

  if (typeof top !== 'number' || typeof height !== 'number' || height <= 0) {
    return null
  }

  return (
    <span
      className="Navigation-Indicator"
      aria-hidden="true"
      style={{'--navigation-target': `${top}px`} as CSSProperties}
    >
      {navLinks.map(({to, Icon}) => (
        <Icon
          key={to}
          className="Navigation-IndicatorIcon"
          fontSize="inherit"
        />
      ))}
    </span>
  )
}

const navLinks: INavLink[] = [
  {tKey: 'home', to: ROUTE.home, Icon: HomeIcon},
  {tKey: 'about', to: ROUTE.about, Icon: PersonIcon},
  {tKey: 'skills', to: ROUTE.skills, Icon: BuildIcon},
  {tKey: 'experience', to: ROUTE.experience, Icon: WorkIcon},
  {tKey: 'portfolio', to: ROUTE.portfolio, Icon: WidgetsIcon},
  {tKey: 'blog', to: ROUTE.blog, Icon: SmartDisplayIcon},
  {tKey: 'contact', to: ROUTE.contact, Icon: MailIcon},
]
