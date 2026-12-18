import type {ReactElement} from 'react'
import cn from 'clsx'
import {useMediaQuery, Fab} from '@mui/material'

import './SocialLinks.scss'
import {getListDelay} from '#utils/helpers'
import {BLANK_LINK_PROPS, QUERY_BREAKPOINT} from '#utils/constants'
import Animate from './Animate'
import Tooltip from './Tooltip'
import type {ISocialLink} from '#utils/types'

interface ISocialLinksProps {
  links: ISocialLink[]
  about?: boolean
}

export default function SocialLinks({
  links,
  about,
}: ISocialLinksProps): ReactElement {
  const xs = useMediaQuery(QUERY_BREAKPOINT.xs)

  return (
    <ul className={cn('SocialLinks', about && 'SocialLinks_about')}>
      {links.map(({Icon, ...link}, index) => (
        <Animate
          key={index}
          el="li"
          className="SocialLinks-Item"
          effect="zoomIn"
          delay={xs ? undefined : getListDelay(index)}
        >
          <Tooltip title={link.title}>
            <Fab
              {...BLANK_LINK_PROPS}
              component="a"
              className="Button Button_contrast"
              href={link.href}
              aria-label={link.title}
            >
              <Icon aria-hidden />
            </Fab>
          </Tooltip>
        </Animate>
      ))}
    </ul>
  )
}
