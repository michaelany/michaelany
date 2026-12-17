import {Navigate, useParams} from 'react-router-dom'

import {Sections} from '#components/common'
import {ROUTE} from '#utils/constants'
import PROJECTS from '#data/projects'
import ProjectDetails from './ProjectDetails'
import ProjectAssets from './ProjectAssets'

export default function Project() {
  const {project: projectName} = useParams()

  const project = PROJECTS.find(project => project.name === projectName)

  if (!project) return <Navigate replace to={ROUTE.portfolio} />

  return (
    <Sections
      firstSection={<ProjectDetails project={project} />}
      secondSection={<ProjectAssets project={project} />}
    />
  )
}
