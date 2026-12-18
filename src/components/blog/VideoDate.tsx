import type {ReactElement} from 'react'
import {useTranslation} from 'react-i18next'
import {format, differenceInCalendarDays, differenceInMonths} from 'date-fns'
import cn from 'clsx'
import {EventRounded as EventIcon} from '@mui/icons-material'

import './VideoDate.scss'
import type {TLng} from '#utils/types'

interface IVideoDateProps {
  className?: string
  withIcon?: boolean
  date: Date
}

export default function VideoDate({
  className,
  withIcon,
  date,
}: IVideoDateProps): ReactElement {
  const {i18n} = useTranslation()
  const lng = i18n.resolvedLanguage === 'ru' ? 'ru' : 'en'

  return (
    <p className={cn(className, 'VideoDate')}>
      {withIcon && <EventIcon className="VideoDate-Icon" />}
      <span>{format(date, 'dd.MM.yyyy')}</span>
      <span>•</span>
      <span>{getTimeSince(date, lng)}</span>
    </p>
  )
}

const getTimeSince = (date: Date, lng: TLng): string => {
  const now = new Date()
  const formatter = relativeTimeFormatter[lng]
  const months = differenceInMonths(now, date)

  if (months >= 12) return formatter.format(-Math.floor(months / 12), 'year')
  if (months > 0) return formatter.format(-months, 'month')

  const days = differenceInCalendarDays(now, date)

  if (days > 0) return formatter.format(-days, 'day')

  return lng === 'ru' ? 'Сегодня' : 'Today'
}

const relativeTimeFormatter: Record<TLng, Intl.RelativeTimeFormat> = {
  en: new Intl.RelativeTimeFormat('en'),
  ru: new Intl.RelativeTimeFormat('ru'),
}
