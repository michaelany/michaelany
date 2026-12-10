import {useState} from 'react'
import {useLocation} from 'react-router-dom'
import {useTranslation} from 'react-i18next'
import {useMediaQuery} from '@mui/material'

import {QUERY_BREAKPOINT, PROJECT_FILTERS} from '#utils/constants'
import {FilterTabs} from '#components/common'
import PROJECTS from '#data/projects'
import ProjectLink from './ProjectLink'
import type {TProjectFilter, IWidth} from '#utils/types'

export default function Projects() {
  const {hash} = useLocation()
  const [filter, setFilter] = useState(() => {
    const hashFilter = PROJECT_FILTERS.find(option => option === hash.slice(1))
    if (hashFilter) return hashFilter

    const saved = localStorage.getItem(storageProp)
    return PROJECT_FILTERS.find(option => option === saved) ?? 'all'
  })
  const {t} = useTranslation()
  const width: IWidth = {
    lg: useMediaQuery(QUERY_BREAKPOINT.lg),
    md: useMediaQuery(QUERY_BREAKPOINT.md),
    sm: useMediaQuery(QUERY_BREAKPOINT.sm),
  }

  const handleChange = (value: TProjectFilter) => {
    localStorage.setItem(storageProp, value)
    setFilter(value)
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

const storageProp = 'filter'
