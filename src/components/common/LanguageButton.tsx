import {useTranslation} from 'react-i18next'
import {Button} from '@mui/material'

import './LanguageButton.scss'
import EnIcon from '#assets/images/en.svg?react'
import RuIcon from '#assets/images/ru.svg?react'
import Tooltip from './Tooltip'

export default function LanguageButton() {
  const {t, i18n} = useTranslation()

  const isRussian = i18n.resolvedLanguage === 'ru'

  const handleLanguageSwitch = () =>
    i18n.changeLanguage(isRussian ? 'en' : 'ru')

  const Icon = isRussian ? RuIcon : EnIcon
  const title = t('title.language')

  return (
    <Tooltip title={title} placement="right">
      <Button
        className="Navigation-Button"
        fullWidth
        aria-label={title}
        onClick={handleLanguageSwitch}
      >
        <Icon className="LanguageButton-Icon" />
      </Button>
    </Tooltip>
  )
}
