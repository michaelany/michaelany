import type {ReactElement} from 'react'
import {useTranslation} from 'react-i18next'

import './Banner.scss'
import {Animate, Section} from '#components/common'
import {ROUTE} from '#utils/constants'
import Laptop from './Laptop'

interface IBannerProps {
  isStacked: boolean
  deferLaptop: boolean
}

export default function Banner({
  isStacked,
  deferLaptop,
}: IBannerProps): ReactElement {
  const {t} = useTranslation()

  return (
    <Section className="Banner" aside colorful nextTo={ROUTE.about}>
      <h2 className="VisuallyHidden">{t('home.subtitle')}</h2>
      <Animate
        className="Banner-Content"
        isAnimatedOnMount={!isStacked}
        effect={isStacked ? undefined : 'plain'}
        duration={isStacked ? undefined : 'long'}
      >
        <Laptop deferScene={deferLaptop} />
      </Animate>
    </Section>
  )
}
