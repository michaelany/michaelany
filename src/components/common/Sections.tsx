import cn from 'clsx'
import type {ReactElement} from 'react'

import './Sections.scss'

interface ISectionsProps {
  contact?: boolean
  firstSection: ReactElement
  secondSection: ReactElement
}

export default function Sections({
  contact,
  firstSection,
  secondSection,
}: ISectionsProps): ReactElement {
  return (
    <div className="Sections">
      <div
        className={cn(
          'Sections-Section',
          !contact && 'Sections-Section_compact'
        )}
      >
        {firstSection}
      </div>
      <div className={cn('Sections-Section', !contact && 'Sections-Animated')}>
        {secondSection}
      </div>
    </div>
  )
}
