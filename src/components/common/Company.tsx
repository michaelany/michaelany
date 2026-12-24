import cn from 'clsx'
import {ButtonBase} from '@mui/material'
import {useColorScheme} from '@mui/material/styles'
import type {MouseEvent, ReactElement} from 'react'

import './Company.scss'
import {BLANK_LINK_PROPS} from '#utils/constants'
import Tooltip from './Tooltip'
import type {ICompany} from '#utils/types'

interface ICompanyProps extends ICompany {
  animated?: boolean
}

export default function Company({
  animated,
  title,
  color,
  href,
  image,
}: ICompanyProps): ReactElement {
  const {colorScheme} = useColorScheme()

  const src =
    colorScheme === 'dark' && image.darkSrc ? image.darkSrc : image.src

  return (
    <Tooltip title={title}>
      <ButtonBase
        {...BLANK_LINK_PROPS}
        component="a"
        className={cn(
          'Company',
          animated && 'Company_animated',
          `ColorInteract ColorInteract_highlight ColorInteract_color_${color}`
        )}
        focusRipple
        href={href}
        onClick={handleLinkClick}
      >
        <img
          className="Company-Image"
          width={image.width}
          height={36}
          src={src}
          alt={title}
          loading="lazy"
        />
      </ButtonBase>
    </Tooltip>
  )
}

const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>) => {
  e.stopPropagation()
}
