import type {ReactElement} from 'react'
import {Tooltip as MuiTooltip, type TooltipProps} from '@mui/material'

import {IS_MOBILE_DEVICE} from '#utils/constants'

export default function Tooltip({
  children,
  ...props
}: TooltipProps): ReactElement {
  return IS_MOBILE_DEVICE ? (
    children
  ) : (
    <MuiTooltip {...props}>{children}</MuiTooltip>
  )
}
