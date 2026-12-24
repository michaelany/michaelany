import type {SvgIcon} from '@mui/material'
import type {ReactElement, FunctionComponent, SVGProps} from 'react'

import type COLOR from '#styles/colors'
import type PROJECT_META from '#data/projectMeta'
import type {TECHNOLOGY_GROUPS} from '#data/technologies'
import type {TECHNOLOGY_TITLE} from '#data/technologyMeta'
import type EN from '#translations/en'
import type {ROUTE} from './constants'

export type TLng = 'ru' | 'en'

export type TSvgIcon = typeof SvgIcon

export type TRoute = (typeof ROUTE)[keyof typeof ROUTE]

export type TTechnologyName =
  (typeof TECHNOLOGY_GROUPS)[number]['technologies'][number]['name']

export type TTechnologyGroupKey = keyof typeof EN.skills.technologyGroup

export type TOccupation = keyof typeof EN.experience.occupation

export type TColor = keyof typeof COLOR.accent

export type TPageColor = TColor | 'alternate'

export type TEffect =
  | 'plain'
  | 'top'
  | 'right'
  | 'bottom'
  | 'left'
  | 'zoomIn'
  | 'zoomInSm'
  | 'zoomOut'
  | 'zoomOutSm'

export type TCompanyName =
  't1' | 'sevenGlyphs' | 'everpoint' | 'mVideo' | 'goRentals'

export type TProjectName = keyof typeof PROJECT_META

export type TProjectType = 'app' | 'site' | 'landing' | 'admin'

export type TProjectFilter = 'all' | TProjectType

export type TVideoSort = 'new' | 'old'

export type TInfoType = 'about' | 'skills'

export type TKey = string | IKeyObject

interface IKeyObject {
  tKey: string
  values?: (string | number)[]
}

export interface ISocialLink {
  title: string
  href: string
  Icon: FunctionComponent<SVGProps<SVGSVGElement>> | TSvgIcon
}

export interface IFeature {
  Icon: TSvgIcon
  tKey: string
  labelValues?: (string | number)[]
  textValues?: (string | number)[]
  links?: ReactElement[]
}

type TTechnologyImages = [standard: string, retina?: string]

export interface ITechnology {
  name: keyof typeof TECHNOLOGY_TITLE
  label: string
  color: TColor
  images: TTechnologyImages
  darkImages?: TTechnologyImages
  href: string
}

export interface ITechnologyGroup {
  tKey: TTechnologyGroupKey
  Icon: TSvgIcon
  technologies: ITechnology[]
}

export interface ICompany {
  title: string
  name: TCompanyName
  color: TColor
  image: {src: string; darkSrc?: string; width: number}
  href: string
}

export interface IPeriodPart {
  tKey: string
  year: number | string
}

export interface IPeriod {
  from: IPeriodPart
  to?: IPeriodPart
}

export interface IJobFeature {
  tKey?: string
  period?: IPeriod
  Icon: TSvgIcon
}

export interface IJob {
  name: TCompanyName
  current?: boolean
  company: ICompany
  occupations: TOccupation[]
  tools?: TTechnologyName[]
  duties?: TKey[]
  achievements?: TKey[]
  features: IJobFeature[]
}

export interface IProjectMeta {
  color: TColor
  companyName: TCompanyName
}

export interface IProjectSummary extends IProjectMeta {
  name: TProjectName
  title?: string
  types: TProjectType[]
  mobileApp?: boolean
  logo: [small: string, standard: string, retina: string]
}

export type TScreenshot = [standard: string, retina?: string]

export interface IProjectImages {
  desktop?: TScreenshot[]
  mobile?: TScreenshot[]
}

export interface IProject extends IProjectSummary {
  private?: boolean
  url?: string
  details?: string
  stores?: [appStore: string, googlePlay: string]
  tools: TTechnologyName[]
  year: number
  textValues?: (string | number)[]
  descriptionValues?: (string | number)[]
  images: IProjectImages
}

export interface IWidth {
  lg: boolean
  md: boolean
  sm: boolean
}

export interface IVideo {
  name: string
  color: TColor
  date: Date
  src: string
  textValues?: (string | number)[]
}
