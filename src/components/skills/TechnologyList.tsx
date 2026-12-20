import {Grid, ButtonBase, type ButtonBaseActions} from '@mui/material'
import {useColorScheme} from '@mui/material/styles'
import type {RefObject, ReactElement} from 'react'

import './TechnologyList.scss'
import {Tooltip} from '#components/common'
import {getTechnologyImages} from '#data/technologies'
import {BLANK_LINK_PROPS} from '#utils/constants'
import type {ITechnology} from '#utils/types'

interface ITechnologyListProps {
  firstTechnologyActionRef?: RefObject<ButtonBaseActions | null>
  technologies: ITechnology[]
}

interface ITechnologyImageProps {
  technology: ITechnology
}

export default function TechnologyList({
  firstTechnologyActionRef,
  technologies,
}: ITechnologyListProps): ReactElement {
  return (
    <Grid component="ul" container>
      {technologies.map((technology, index) => (
        <Grid
          key={index}
          component="li"
          size={{xs: 6, sm: 4, md: 3, lg: 4, xl: 3}}
        >
          <Tooltip title={technology.label}>
            <ButtonBase
              {...BLANK_LINK_PROPS}
              component="a"
              className={`Technologies-Item ColorInteract ColorInteract_highlight ColorInteract_color_${technology.color}`}
              focusRipple
              href={technology.href}
              aria-label={technology.label}
              action={index === 0 ? firstTechnologyActionRef : undefined}
            >
              <TechnologyImage technology={technology} />
            </ButtonBase>
          </Tooltip>
        </Grid>
      ))}
    </Grid>
  )
}

const TechnologyImage = ({technology}: ITechnologyImageProps): ReactElement => {
  const {colorScheme} = useColorScheme()

  const isDark = colorScheme === 'dark'
  const [src, retina] = getTechnologyImages(technology, isDark)

  return (
    <img
      className="Technologies-Image"
      width={100}
      height={100}
      src={src}
      srcSet={retina && `${retina} 2x`}
      alt={technology.label}
      loading="lazy"
    />
  )
}
