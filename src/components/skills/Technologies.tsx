import {useTranslation} from 'react-i18next'
import type {Dispatch, SetStateAction, RefObject, ReactElement} from 'react'
import {
  useMediaQuery,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Stack,
  type ButtonBaseActions,
} from '@mui/material'
import {ExpandMoreRounded as ExpandMoreIcon} from '@mui/icons-material'

import './Technologies.scss'
import {Animate, Section, ExpandAction} from '#components/common'
import {TECHNOLOGY_GROUPS} from '#data/technologies'
import {ROOT, ROUTE, QUERY_BREAKPOINT} from '#utils/constants'
import {scrollToView} from '#utils/helpers'
import TechnologyList from './TechnologyList'
import type {TTechnologyGroupKey} from '#utils/types'

interface ITechnologiesProps {
  sectionRef: RefObject<HTMLElement | null>
  firstTechnologyActionRef: RefObject<ButtonBaseActions | null>
  expanded: TTechnologyGroupKey[]
  setExpanded: Dispatch<SetStateAction<TTechnologyGroupKey[]>>
}

export default function Technologies({
  sectionRef,
  firstTechnologyActionRef,
  expanded,
  setExpanded,
}: ITechnologiesProps): ReactElement {
  const {t} = useTranslation()
  const md = useMediaQuery(QUERY_BREAKPOINT.md)

  const isAllExpanded = expanded.length === TECHNOLOGY_GROUPS.length

  const handleExpand =
    (tKey: TTechnologyGroupKey): (() => void) =>
    () =>
      setExpanded(keys =>
        keys.includes(tKey) ? keys.filter(key => key !== tKey) : [...keys, tKey]
      )

  const handleExpandAll = () => {
    setExpanded(isAllExpanded ? [] : TECHNOLOGY_GROUPS.map(group => group.tKey))
    if (isAllExpanded) return
    scrollToView(ROOT)
  }

  return (
    <Section
      aside
      colorful
      sectionRef={sectionRef}
      prevTo={ROUTE.about}
      nextTo={ROUTE.experience}
    >
      <h2 className="VisuallyHidden">{t('skills.subtitle')}</h2>
      <div>
        <Animate
          effect={md ? undefined : 'right'}
          duration={md ? undefined : 'long'}
        >
          <ul className="Technologies-Groups">
            {TECHNOLOGY_GROUPS.map(({tKey, Icon, technologies}, index) => (
              <Accordion
                key={tKey}
                component="li"
                expanded={expanded.includes(tKey)}
                onChange={handleExpand(tKey)}
              >
                <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                  <Stack component="h3" className="Technologies-Title">
                    <Icon
                      className="Colorful Colorful_muted"
                      fontSize="small"
                    />
                    {t(`skills.technologyGroup.${tKey}`)}
                  </Stack>
                </AccordionSummary>
                <AccordionDetails>
                  <TechnologyList
                    technologies={technologies}
                    firstTechnologyActionRef={
                      index === 0 ? firstTechnologyActionRef : undefined
                    }
                  />
                </AccordionDetails>
              </Accordion>
            ))}
          </ul>
          <ExpandAction
            type="second"
            expanded={isAllExpanded}
            onToggle={handleExpandAll}
          />
        </Animate>
      </div>
    </Section>
  )
}
