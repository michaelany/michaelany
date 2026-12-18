import type {ReactElement} from 'react'
import {Link} from 'react-router-dom'
import cn from 'clsx'
import {useTranslation} from 'react-i18next'
import {Grid, Button} from '@mui/material'
import {
  ChevronLeftRounded as ChevronLeftIcon,
  ChevronRightRounded as ChevronRightIcon,
} from '@mui/icons-material'

import './Pagination.scss'
import {ROUTE} from '#utils/constants'
import type {TRoute} from '#utils/types'

interface IPaginationProps {
  halfWidth?: boolean
  prevTo?: TRoute
  nextTo?: TRoute
}

export default function Pagination({
  halfWidth,
  prevTo,
  nextTo,
}: IPaginationProps): ReactElement {
  const {t} = useTranslation()

  return (
    <div
      className={cn(
        'Pagination',
        halfWidth && 'Pagination_halfWidth',
        'Actions'
      )}
    >
      <Grid className="Pagination-Links" container spacing={2}>
        {prevTo && (
          <Grid size={{xs: 12, sm: 6}}>
            <Button
              component={Link}
              className="Pagination-Link"
              fullWidth
              to={prevTo}
              startIcon={<ChevronLeftIcon />}
            >
              {t(`title.${pathKey[prevTo]}`)}
            </Button>
          </Grid>
        )}
        {nextTo && (
          <Grid size={{xs: 12, sm: 6}}>
            <Button
              component={Link}
              className="Pagination-Link"
              fullWidth
              to={nextTo}
              endIcon={<ChevronRightIcon />}
            >
              {t(`title.${pathKey[nextTo]}`)}
            </Button>
          </Grid>
        )}
      </Grid>
    </div>
  )
}

const pathKey = {
  [ROUTE.home]: 'home',
  [ROUTE.about]: 'about',
  [ROUTE.skills]: 'skills',
  [ROUTE.experience]: 'experience',
  [ROUTE.portfolio]: 'portfolio',
  [ROUTE.blog]: 'blog',
  [ROUTE.contact]: 'contact',
}
