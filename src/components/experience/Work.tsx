import type {ReactElement} from 'react'
import {useTranslation, Trans} from 'react-i18next'
import {Link} from 'react-router-dom'
import {Link as MuiLink} from '@mui/material'

import './Work.scss'
import {useStore} from '#components/base/StoreProvider'
import {Animate, Section, ExpandAction} from '#components/common'
import {
  FIRST_WEBSITE_AGE,
  CAREER_START_YEAR,
  BLANK_LINK_PROPS,
  ROOT,
  ROUTE,
} from '#utils/constants'
import {scrollToView} from '#utils/helpers'
import {COMPANY} from '#data/common'
import JOBS from '#data/jobs'
import Job from './Job'
import type {TCompanyName} from '#utils/types'

export default function Work(): ReactElement {
  const {t} = useTranslation()
  const [expanded = [JOBS[0].name], setExpanded] = useStore().expandedCompanies

  const isAllExpanded = JOBS.every(job => expanded.includes(job.name))

  const handleExpand = (companyName: TCompanyName) =>
    setExpanded(
      expanded.includes(companyName)
        ? expanded.filter(name => name !== companyName)
        : [...expanded, companyName]
    )

  const handleExpandAll = () => {
    setExpanded(isAllExpanded ? [] : JOBS.map(job => job.name))
    if (isAllExpanded) return
    scrollToView(ROOT)
  }

  return (
    <Section>
      <h1 className="Title">{t('title.experience')}</h1>
      <p className="MainText">
        <Trans
          i18nKey="experience.text"
          values={[
            COMPANY.goRentals.title,
            FIRST_WEBSITE_AGE,
            CAREER_START_YEAR,
          ]}
          components={[
            <strong />,
            <MuiLink
              {...BLANK_LINK_PROPS}
              className="Link"
              href={COMPANY.goRentals.href}
            />,
            <MuiLink
              component={Link}
              className="Link Lowercase"
              to={ROUTE.blog}
            />,
          ]}
        />
        .
      </p>
      <Animate>
        <ul className="Work">
          {JOBS.map(job => (
            <Job
              key={job.name}
              job={job}
              t={t}
              expanded={expanded.includes(job.name)}
              onExpand={handleExpand}
            />
          ))}
        </ul>
        <ExpandAction
          type="second"
          expanded={isAllExpanded}
          onToggle={handleExpandAll}
        />
      </Animate>
    </Section>
  )
}
