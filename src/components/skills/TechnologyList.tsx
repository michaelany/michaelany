import {Grid, ButtonBase, type ButtonBaseActions} from '@mui/material'
import type {RefObject} from 'react'

import './TechnologyList.scss'
import {Tooltip} from '#components/common'
import {BLANK_LINK_PROPS} from '#utils/constants'
import type {ITechnology} from '#utils/types'

interface ITechnologyListProps {
  technologies: ITechnology[]
  firstTechnologyActionRef?: RefObject<ButtonBaseActions | null>
}

export default function TechnologyList({
  technologies,
  firstTechnologyActionRef,
}: ITechnologyListProps) {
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
              <img
                className="Technologies-Image"
                width={100}
                height={100}
                src={technology.images[0]}
                srcSet={`${technology.images[1]} 2x`}
                alt={technology.label}
                loading="lazy"
              />
            </ButtonBase>
          </Tooltip>
        </Grid>
      ))}
    </Grid>
  )
}
