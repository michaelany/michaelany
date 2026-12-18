import {useTranslation} from 'react-i18next'
import {matchPath, NavLink, useLocation} from 'react-router-dom'
import {Button, SvgIcon, Tab, Tabs} from '@mui/material'
import {useColorScheme} from '@mui/material/styles'
import {
  ArrowBackRounded as ArrowBackIcon,
  HomeRounded as HomeIcon,
  PersonRounded as PersonIcon,
  BuildRounded as BuildIcon,
  WorkRounded as WorkIcon,
  WidgetsRounded as WidgetsIcon,
  SmartDisplayRounded as SmartDisplayIcon,
  MailRounded as MailIcon,
  DarkModeRounded as DarkModeIcon,
  LightModeRounded as LightModeIcon,
} from '@mui/icons-material'
import type {ComponentProps, CSSProperties, ReactElement} from 'react'
import type {TFunction} from 'i18next'

import './Navigation.scss'
import EnIcon from '#assets/icons/en.svg?react'
import RuIcon from '#assets/icons/ru.svg?react'
import {ROUTE} from '#utils/constants'
import Tooltip from './Tooltip'
import type {TRoute, TSvgIcon} from '#utils/types'

interface INavigationProps {
  onClose?: () => void
}

interface INavigationTabProps {
  value: TRoute
  title: string
  Icon: TSvgIcon
  onClick?: () => void
}

interface IThemeButtonProps {
  t: TFunction
}

interface INavLink {
  tKey: keyof typeof ROUTE
  to: TRoute
  Icon: TSvgIcon
}

export default function Navigation({onClose}: INavigationProps): ReactElement {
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
      <ThemeButton t={t} />
    </nav>
  )
}

const NavigationTab = ({
  title,
  Icon,
  ...props
}: INavigationTabProps): ReactElement => (
  <Tooltip title={title} placement="right">
    <Tab
      {...props}
      component={NavLink}
      className="Navigation-Button"
      nativeButton={false}
      to={props.value}
      icon={<Icon fontSize="inherit" />}
      aria-label={title}
    />
  </Tooltip>
)

const NavigationIndicator = ({
  style,
}: ComponentProps<'span'>): ReactElement | null => {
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

const ThemeButton = ({t}: IThemeButtonProps): ReactElement => {
  const {colorScheme, setMode} = useColorScheme()

  const isDark = colorScheme === 'dark'

  const handleThemeSwitch = () => setMode(isDark ? 'light' : 'dark')

  const Icon = isDark ? DarkModeIcon : LightModeIcon
  const title = t(isDark ? 'theme.dark' : 'theme.light')
  const label = t(isDark ? 'theme.switchToLight' : 'theme.switchToDark')

  return (
    <Tooltip title={title} placement="right">
      <Button
        className="Navigation-Button"
        fullWidth
        aria-label={label}
        onClick={handleThemeSwitch}
      >
        <Icon fontSize="inherit" />
      </Button>
    </Tooltip>
  )
}

const LanguageButton = (): ReactElement => {
  const {t, i18n} = useTranslation()

  const isRussian = i18n.resolvedLanguage === 'ru'

  const handleLanguageSwitch = (): Promise<TFunction> =>
    i18n.changeLanguage(isRussian ? 'en' : 'ru')

  const Icon = isRussian ? RuIcon : EnIcon
  const title = t('title.language')
  const label = t('switchLanguage')

  return (
    <Tooltip title={title} placement="right">
      <Button
        className="Navigation-Button"
        fullWidth
        aria-label={label}
        onClick={handleLanguageSwitch}
      >
        <SvgIcon component={Icon} fontSize="inherit" />
      </Button>
    </Tooltip>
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
