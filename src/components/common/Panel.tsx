import cn from 'clsx'
import type {ReactElement} from 'react'

import './Panel.scss'
import DesktopSvg from '#assets/images/desktop.svg?react'

interface IPanelProps {
  children?: ReactElement
  className?: string
}

export default function Panel({
  children,
  className,
}: IPanelProps): ReactElement {
  return (
    <div className={cn(className, 'Panel')}>
      <DesktopSvg className="Panel-Svg" />
      {children}
    </div>
  )
}
