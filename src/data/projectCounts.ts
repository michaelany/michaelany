import PROJECT_META from './projectMeta'

const PRIVATE_AND_OTHER_COMPANY_PROJECTS_COUNT = {
  goRentals: ['GO Rentals', 'TanGO', 'TanGO New'].length,
  sevenGlyphs: ['PCNZ', 'PCNZ Landing', 'Ted Manson Foundation', 'FCDC'].length,
  t1: ['Dinamo Promo', 'Inter RAO'].length + 2,
}

const projects = Object.values(PROJECT_META)

const PROJECTS_COUNT = Object.values(
  PRIVATE_AND_OTHER_COMPANY_PROJECTS_COUNT
).reduce((sum, count) => sum + count, projects.length)

const SEVEN_GLYPHS_PROJECTS_COUNT =
  projects.filter(project => project.companyName === 'sevenGlyphs').length +
  PRIVATE_AND_OTHER_COMPANY_PROJECTS_COUNT.sevenGlyphs

export {
  PRIVATE_AND_OTHER_COMPANY_PROJECTS_COUNT,
  PROJECTS_COUNT,
  SEVEN_GLYPHS_PROJECTS_COUNT,
}
