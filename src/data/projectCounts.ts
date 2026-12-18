import type {TCompanyName} from '#utils/types'
import PROJECT_META from './projectMeta'

const sevenGlyphs = ['PCNZ', 'PCNZ Landing', 'Ted Manson Foundation', 'FCDC']
  .length

const PRIVATE_AND_OTHER_COMPANY_PROJECTS_COUNT: Partial<
  Record<TCompanyName, number>
> = {
  sevenGlyphs,
  goRentals: ['GO Rentals', 'TanGO', 'TanGO New'].length,
  t1: ['Dinamo Promo', 'Inter RAO'].length + 2,
}

const projects = Object.values(PROJECT_META)

const PROJECTS_COUNT = Object.values(
  PRIVATE_AND_OTHER_COMPANY_PROJECTS_COUNT
).reduce((sum, count) => sum + count, projects.length)

const SEVEN_GLYPHS_PROJECTS_COUNT =
  projects.filter(project => project.companyName === 'sevenGlyphs').length +
  sevenGlyphs

export {
  PRIVATE_AND_OTHER_COMPANY_PROJECTS_COUNT,
  PROJECTS_COUNT,
  SEVEN_GLYPHS_PROJECTS_COUNT,
}
