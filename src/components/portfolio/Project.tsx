import type {ReactElement} from 'react'
import {Navigate, useParams} from 'react-router-dom'

import {Sections} from '#components/common'
import {ROUTE} from '#utils/constants'
import PROJECTS from '#data/projects'
import PROJECT_DETAILS from '#data/projectDetails'
import ProjectDetails from './ProjectDetails'
import ProjectAssets from './ProjectAssets'

export default function Project(): ReactElement {
  const {project: projectName} = useParams()

  const summary = PROJECTS.find(project => project.name === projectName)

  if (!summary) return <Navigate replace to={ROUTE.portfolio} />

  const project = {...summary, ...PROJECT_DETAILS[summary.name]}

  return (
    <Sections
      firstSection={<ProjectDetails project={project} />}
      secondSection={<ProjectAssets project={project} />}
    />
  )
}
