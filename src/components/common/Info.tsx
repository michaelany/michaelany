import {memo} from 'react'
import {useTranslation, Trans} from 'react-i18next'

import {Section} from '#components/common'
import {useStore} from '#components/base/StoreProvider'
import {scrollToView} from '#utils/helpers'
import {ROOT} from '#utils/constants'
import Features from './Features'
import ExpandAction from './ExpandAction'
import type {IFeature} from '#utils/types'

interface IInfoProps {
  type: 'about' | 'skills'
  features: IFeature[]
  transComponents: any[]
  textValues?: (string | number)[]
}

const Info = memo(
  ({type, textValues, transComponents, features}: IInfoProps) => {
    const {t} = useTranslation()
    const [isExpanded, setExpanded] = useStore().expandedDetails[type]

    const handleToggle = () => {
      setExpanded(!isExpanded)
      if (isExpanded) return
      scrollToView(ROOT)
    }

    return (
      <Section>
        <h1 className="Title">{t(`title.${type}`)}</h1>
        <p className="MainText">
          <Trans
            i18nKey={`${type}.text`}
            values={textValues}
            components={transComponents}
          />
          .
        </p>
        <Features t={t} type={type} extra={isExpanded} items={features} />
        <ExpandAction animated expanded={isExpanded} onToggle={handleToggle} />
      </Section>
    )
  }
)

export default Info
