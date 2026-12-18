import {memo, type ReactElement} from 'react'
import {Trans} from 'react-i18next'
import {useMediaQuery, Collapse, Grid} from '@mui/material'
import type {TFunction} from 'i18next'

import './Features.scss'
import {Animate} from '#components/common'
import {QUERY_BREAKPOINT} from '#utils/constants'
import {getListDelay} from '#utils/helpers'
import {DURATION} from '#styles/tokens'
import type {IFeature, TInfoType} from '#utils/types'

interface IFeaturesProps {
  t: TFunction
  type: TInfoType
  extra: boolean
  items: IFeature[]
}

interface IExtraContentProps {
  t: TFunction
  type: TInfoType
  item: Omit<IFeature, 'Icon'>
}

const Features = memo(
  ({t, type, extra, items}: IFeaturesProps): ReactElement => {
    const xs = useMediaQuery(QUERY_BREAKPOINT.xs)

    return (
      <Grid component="ul" container spacing={xs ? 4 : 6}>
        {items.map(({Icon, ...item}, index) => (
          <Grid
            key={index}
            component="li"
            className="Features-Item"
            size={{xs: 12, sm: 6}}
          >
            <Animate
              effect={xs ? undefined : 'random'}
              delay={xs ? undefined : getListDelay(index % 2)}
            >
              <Icon className="Features-Icon Colorful Colorful_muted" />
              <p className="Features-Label">
                {t(
                  `${type}.feature.${item.tKey}.label`,
                  item.labelValues
                    ? {
                        replace: item.labelValues,
                      }
                    : undefined
                )}
              </p>
              <Collapse unmountOnExit in={extra} timeout={DURATION.long}>
                <ExtraContent t={t} type={type} item={item} />
              </Collapse>
            </Animate>
          </Grid>
        ))}
      </Grid>
    )
  }
)

const ExtraContent = ({t, type, item}: IExtraContentProps): ReactElement => {
  const tKey = `${type}.feature.${item.tKey}.text`

  return (
    <p className="Features-Description FadeIn">
      {item.links ? (
        <Trans
          i18nKey={tKey}
          values={item.textValues}
          components={item.links}
        />
      ) : (
        t(tKey, {replace: item.textValues})
      )}
      .
    </p>
  )
}

export default Features
