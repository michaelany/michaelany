import {SvgIcon} from '@mui/material'
import type {ReactNode, FunctionComponent, SVGProps} from 'react'

export type TLng = 'ru' | 'en'

type TSvgIcon = typeof SvgIcon

export type TRoute =
  | '/'
  | '/about'
  | '/skills'
  | '/experience'
  | '/portfolio'
  | '/blog'
  | '/contact'

export type TColor =
  'neutral' | 'blue' | 'green' | 'grass' | 'red' | 'yellow' | 'violet'

export type TPageColor = TColor | 'white' | 'alternate'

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

export type TProjectType = 'app' | 'site' | 'landing' | 'admin'

export type TProjectFilter = 'all' | TProjectType

export type TVideoSort = 'new' | 'old'

export type TKey = string | TKeyObject

export interface TKeyObject {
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
  links?: ReactNode[]
}

export interface ITechnology {
  disabled?: boolean
  name: string
  label: string
  color: TColor
  images: any[]
  href: string
}

export interface ITechnologyGroup {
  tKey: TKey
  Icon: TSvgIcon
  technologies: ITechnology[]
}

export interface ICompany {
  title: string
  name: TCompanyName
  color: TColor
  image: string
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
  disabled?: boolean
}

export interface IJob {
  name: TCompanyName
  current?: boolean
  company: ICompany
  occupations: TKey[]
  tools?: string[]
  duties?: TKey[]
  achievements?: TKey[]
  features: IJobFeature[]
}

export interface IProjectImages {
  logo: any[]
  desktop?: any[][]
  mobile?: any[][]
}

export interface IProject {
  name: string
  color: TColor
  title?: string
  types: TProjectType[]
  mobileApp?: boolean
  private?: boolean
  companyName: TCompanyName
  url?: string
  details?: string
  stores?: string[]
  tools: string[]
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
