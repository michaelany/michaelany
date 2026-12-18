import {Fragment, type ReactElement} from 'react'
import {Link} from 'react-router-dom'
import cn from 'clsx'
import {
  Chip,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Avatar,
  Stack,
} from '@mui/material'
import {
  ExpandMoreRounded as ExpandMoreIcon,
  ForwardRounded as ForwardIcon,
  BusinessCenterRounded as BusinessCenterIcon,
  EmojiEventsRounded as EmojiEventsIcon,
  DashboardCustomizeRounded as DashboardCustomizeIcon,
  ConstructionRounded as ConstructionIcon,
} from '@mui/icons-material'
import type {TFunction} from 'i18next'

import './Job.scss'
import {Tooltip, Company} from '#components/common'
import {getPeriodDateTime, tPeriodPart} from '#utils/helpers'
import {getTechnology} from '#data/technologies'
import PROJECTS from '#data/projects'
import {PRIVATE_AND_OTHER_COMPANY_PROJECTS_COUNT} from '#data/projectCounts'
import {ROUTE} from '#utils/constants'
import type {
  IJob,
  IJobFeature,
  TKey,
  TOccupation,
  TTechnologyName,
  TCompanyName,
} from '#utils/types'

interface IJobProps {
  job: IJob
  t: TFunction
  expanded: boolean
  onExpand: (companyName: TCompanyName) => void
}

interface IOccupationsProps {
  t: TFunction
  current?: boolean
  occupations: TOccupation[]
}

interface IFeaturesProps {
  t: TFunction
  features: IJobFeature[]
}

interface IProjectsProps {
  t: TFunction
  companyName: TCompanyName
}

interface IToolsProps {
  t: TFunction
  tools: TTechnologyName[]
}

interface IBlockProps {
  t: TFunction
  isDuties?: boolean
  items: TKey[]
}

export default function Job({
  job,
  t,
  expanded,
  onExpand,
}: IJobProps): ReactElement {
  const handleExpandToggle = () => onExpand(job.name)

  const hasProjects = job.name !== 'mVideo' && job.name !== 'goRentals'

  return (
    <Accordion
      component="li"
      className="Job"
      expanded={expanded}
      onChange={handleExpandToggle}
    >
      <AccordionSummary expandIcon={<ExpandMoreIcon />}>
        <div className="Job-Company">
          <Company {...job.company} />
        </div>
      </AccordionSummary>
      <AccordionDetails className="Job-Content">
        <Occupations
          t={t}
          current={job.current}
          occupations={job.occupations}
        />
        <Features t={t} features={job.features} />
        {hasProjects && <Projects t={t} companyName={job.name} />}
        {job.duties && <Block isDuties t={t} items={job.duties} />}
        {job.achievements && <Block t={t} items={job.achievements} />}
        {job.tools && <Tools t={t} tools={job.tools} />}
      </AccordionDetails>
    </Accordion>
  )
}

const Occupations = ({
  t,
  current,
  occupations,
}: IOccupationsProps): ReactElement => {
  const renderOccupation = (
    occupation: TOccupation,
    index: number
  ): ReactElement => {
    const isLatest = index === 0
    const isCurrent = isLatest && current

    return (
      <Fragment key={index}>
        <h3
          className={cn(
            'Job-Occupation',
            isLatest && 'Job-Occupation_last',
            isCurrent && 'Job-Occupation_current'
          )}
        >
          <span>
            {t(`experience.occupation.${occupation}`)}
            {isCurrent && (
              <Tooltip title={t('experience.current')} enterDelay={0}>
                <span className="Job-Badge" />
              </Tooltip>
            )}
          </span>
        </h3>
        {index < occupations.length - 1 && (
          <ForwardIcon className="Job-UpIcon" />
        )}
      </Fragment>
    )
  }

  return (
    <div className="Job-Occupations">{occupations.map(renderOccupation)}</div>
  )
}

const Features = ({t, features}: IFeaturesProps): ReactElement => (
  <Stack component="ul" sx={{justifyContent: 'center', mb: 3}}>
    {features.map(({Icon, ...feature}, index) => (
      <Chip
        key={index}
        component="li"
        className="Chip Chip_color_violet"
        icon={<Icon />}
        label={
          feature.period ? (
            <>
              <time dateTime={getPeriodDateTime(feature.period.from)}>
                {tPeriodPart(t, feature.period.from)}
              </time>{' '}
              —{' '}
              {feature.period.to ? (
                <time dateTime={getPeriodDateTime(feature.period.to)}>
                  {tPeriodPart(t, feature.period.to)}
                </time>
              ) : (
                '...'
              )}
            </>
          ) : (
            t(`experience.job.feature.${feature.tKey}`)
          )
        }
      />
    ))}
  </Stack>
)

const Projects = ({t, companyName}: IProjectsProps): ReactElement => {
  const projects = PROJECTS.filter(
    project => project.companyName === companyName
  )

  const otherProjectsCount =
    PRIVATE_AND_OTHER_COMPANY_PROJECTS_COUNT[companyName]

  return (
    <div className="Job-Block">
      <h4 className="Job-SubTitle">
        <DashboardCustomizeIcon />
        <span className="Job-SubTitleText">{t('experience.projects')}</span>
      </h4>
      <Stack component="ul">
        {projects.map(project => (
          <li key={project.name}>
            <Chip
              component={Link}
              className={`Chip Chip_color_${project.color}`}
              clickable
              variant="filled"
              avatar={<Avatar src={project.logo[0]} alt={project.name} />}
              label={
                project.title ?? t(`portfolio.project.${project.name}.title`)
              }
              to={`${ROUTE.portfolio}/${project.name}`}
            />
          </li>
        ))}
        {otherProjectsCount && (
          <li>
            <Chip
              className="Job-Count Chip Chip_color_violet"
              avatar={
                <Avatar>
                  <strong>+{otherProjectsCount}</strong>
                </Avatar>
              }
              label={`NDA/${t('experience.other')}`}
            />
          </li>
        )}
      </Stack>
    </div>
  )
}

const Tools = ({t, tools}: IToolsProps): ReactElement => {
  const technologies = tools.map(getTechnology)

  return (
    <div className="Job-Block">
      <h4 className="Job-SubTitle">
        <ConstructionIcon />
        <span className="Job-SubTitleText">{t('experience.tools')}</span>
      </h4>
      <Stack component="ul">
        {technologies.map(technology => (
          <Chip
            key={technology.name}
            component="li"
            className={`Chip Chip_color_${technology.color}`}
            avatar={
              <Avatar src={technology.images[0]} alt={technology.label} />
            }
            label={technology.label}
          />
        ))}
      </Stack>
    </div>
  )
}

const Block = ({t, isDuties, items}: IBlockProps): ReactElement => (
  <div className="Job-Block">
    <h4 className="Job-SubTitle">
      {isDuties ? <BusinessCenterIcon /> : <EmojiEventsIcon />}
      <span className="Job-SubTitleText">
        {t(`experience.${isDuties ? 'duties' : 'achievements'}`)}
      </span>
    </h4>
    <ul className="Job-Items">
      {items.map((item, index) => (
        <li key={index} className="Job-Item">
          {t(
            `experience.job.${isDuties ? 'duty' : 'achievement'}.${
              typeof item === 'string' ? item : item.tKey
            }`,
            typeof item === 'object' ? {replace: item.values} : undefined
          )}
        </li>
      ))}
    </ul>
  </div>
)
