import {useEffect, type ReactElement} from 'react'
import {useLocation, useNavigate} from 'react-router-dom'
import {useTranslation} from 'react-i18next'
import {useMediaQuery} from '@mui/material'

import {QUERY_BREAKPOINT, PROJECT_FILTERS} from '#utils/constants'
import {FilterTabs} from '#components/common'
import {useStore} from '#components/base/StoreProvider'
import PROJECTS from '#data/projects'
import ProjectLink from './ProjectLink'
import type {TProjectFilter} from '#utils/types'

export default function Projects(): ReactElement {
  const {pathname, search, hash} = useLocation()
  const navigate = useNavigate()
  const [savedFilter, setFilter] = useStore().projectFilter
  const {t} = useTranslation()
  const width = {
    lg: useMediaQuery(QUERY_BREAKPOINT.lg),
    md: useMediaQuery(QUERY_BREAKPOINT.md),
    sm: useMediaQuery(QUERY_BREAKPOINT.sm),
  }

  const hashFilter = PROJECT_FILTERS.find(option => option === hash.slice(1))
  const filter = hashFilter ?? savedFilter

  useEffect(() => {
    if (hashFilter) setFilter(hashFilter)
  }, [hashFilter, setFilter])

  const handleChange = (value: TProjectFilter) => {
    setFilter(value)
    if (hashFilter) navigate({pathname, search}, {replace: true})
  }

  const filteredProjects =
    filter === 'all'
      ? PROJECTS
      : PROJECTS.filter(project => project.types.includes(filter))

  return (
    <>
      <FilterTabs
        ariaLabel={t('portfolio.filterLabel')}
        values={PROJECT_FILTERS}
        value={filter}
        getLabel={option => t(`portfolio.filter.${option}`)}
        onChange={handleChange}
      />
      <ul className="Cards">
        {filteredProjects.map((project, index) => (
          <ProjectLink
            key={`${project.name}-${filter}`}
            t={t}
            width={width}
            index={index}
            project={project}
          />
        ))}
      </ul>
    </>
  )
}
