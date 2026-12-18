import {useEffect, useMemo, useRef, type ReactElement} from 'react'
import {Link} from 'react-router-dom'
import {Link as MuiLink, type ButtonBaseActions} from '@mui/material'

import {Sections, Info} from '#components/common'
import {useStore} from '#components/base/StoreProvider'
import {scrollToView} from '#utils/helpers'
import {BLANK_LINK_PROPS, PROJECT_FILTERS, ROUTE} from '#utils/constants'
import {CONTACT_LINK} from '#data/common'
import SKILLS from '#data/skills'
import {TECHNOLOGY_TITLE} from '#data/technologyMeta'
import {TECHNOLOGY_GROUPS} from '#data/technologies'
import Technologies from './Technologies'

export default function Skills(): ReactElement {
  const [expanded, setExpanded] = useStore().expandedSkills
  const sectionRef = useRef<HTMLElement>(null)
  const firstTechnologyActionRef = useRef<ButtonBaseActions>(null)
  const shouldFocusFirstTechnology = useRef(false)

  const features = useMemo(() => {
    const handleShowTechnologies = () => {
      shouldFocusFirstTechnology.current = true
      setExpanded(TECHNOLOGY_GROUPS.map(group => group.tKey))
    }

    const toolsLink = (
      <MuiLink
        component="button"
        className="Link"
        onClick={handleShowTechnologies}
      />
    )

    return SKILLS.map(item =>
      item.tKey === 'tools' ? {...item, links: [toolsLink]} : item
    )
  }, [setExpanded])

  useEffect(() => {
    if (!shouldFocusFirstTechnology.current) return
    shouldFocusFirstTechnology.current = false
    firstTechnologyActionRef.current?.focusVisible()
    if (sectionRef.current) scrollToView(sectionRef.current)
  }, [expanded])

  return (
    <Sections
      firstSection={
        <Info
          type="skills"
          textValues={textValues}
          transComponents={transComponents}
          features={features}
        />
      }
      secondSection={
        <Technologies
          expanded={expanded}
          sectionRef={sectionRef}
          firstTechnologyActionRef={firstTechnologyActionRef}
          setExpanded={setExpanded}
        />
      }
    />
  )
}

const transComponents = [
  <MuiLink
    component={Link}
    className="Link"
    to={`${ROUTE.portfolio}#${PROJECT_FILTERS[1]}`}
  />,
  <MuiLink
    component={Link}
    className="Link"
    to={`${ROUTE.portfolio}#${PROJECT_FILTERS[2]}`}
  />,
  <MuiLink
    component={Link}
    className="Link"
    to={`${ROUTE.portfolio}#${PROJECT_FILTERS[3]}`}
  />,
  <MuiLink
    component={Link}
    className="Link"
    to={`${ROUTE.portfolio}#${PROJECT_FILTERS[4]}`}
  />,
  <strong />,
  <MuiLink
    {...BLANK_LINK_PROPS}
    className="Link"
    href={`${CONTACT_LINK.youTube.href}/videos`}
  />,
]

const textValues = [
  TECHNOLOGY_TITLE.react,
  TECHNOLOGY_TITLE.vue,
  'SSR',
  TECHNOLOGY_TITLE.next,
  TECHNOLOGY_TITLE.nuxt,
  TECHNOLOGY_TITLE.codex,
  TECHNOLOGY_TITLE.claudecode,
  CONTACT_LINK.youTube.title,
  TECHNOLOGY_TITLE.finalcut,
]
