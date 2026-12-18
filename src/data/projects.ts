import {publicImg} from '#utils/helpers'
import PROJECT_META from './projectMeta'
import type {TProjectName, IProjectMeta, IProjectSummary} from '#utils/types'

const commonLogo = {
  ally: [
    publicImg('logos/ally_sm.png'),
    publicImg('logos/ally.png'),
    publicImg('logos/ally@2x.png'),
  ],
  pridefit: [
    publicImg('logos/pridefit_sm.png'),
    publicImg('logos/pridefit.png'),
    publicImg('logos/pridefit@2x.png'),
  ],
  madfit: [
    publicImg('logos/madfit_sm.png'),
    publicImg('logos/madfit.png'),
    publicImg('logos/madfit@2x.png'),
  ],
  roadNinja: [
    publicImg('logos/road-ninja_sm.png'),
    publicImg('logos/road-ninja.png'),
    publicImg('logos/road-ninja@2x.png'),
  ],
  presentMe: [
    publicImg('logos/present-me_sm.png'),
    publicImg('logos/present-me.png'),
    publicImg('logos/present-me@2x.png'),
  ],
  vaillant: [
    publicImg('logos/vaillant_sm.png'),
    publicImg('logos/vaillant.png'),
    publicImg('logos/vaillant@2x.png'),
  ],
  sevenGlyphs: [
    publicImg('logos/7glyphs_sm.png'),
    publicImg('logos/7glyphs.png'),
    publicImg('logos/7glyphs@2x.png'),
  ],
  strongher: [
    publicImg('logos/strongher_sm.png'),
    publicImg('logos/strongher.png'),
    publicImg('logos/strongher@2x.png'),
  ],
  foodprint: [
    publicImg('logos/foodprint_sm.png'),
    publicImg('logos/foodprint.png'),
    publicImg('logos/foodprint@2x.png'),
  ],
  lazyaz: [
    publicImg('logos/lazyaz_sm.png'),
    publicImg('logos/lazyaz.png'),
    publicImg('logos/lazyaz@2x.png'),
  ],
} satisfies Record<string, IProjectSummary['logo']>

const projectSummaries: Record<
  TProjectName,
  Omit<IProjectSummary, 'name' | keyof IProjectMeta>
> = {
  'go-rentals': {
    title: 'GO Rentals',
    types: ['site', 'app'],
    logo: [
      publicImg('logos/go-rentals_sm.png'),
      publicImg('logos/go-rentals.png'),
      publicImg('logos/go-rentals@2x.png'),
    ],
  },
  'madfit-2': {
    title: 'MadFit 2.0',
    types: ['site', 'app'],
    logo: commonLogo.madfit,
  },
  'best-me': {
    title: 'Best Me',
    types: ['app'],
    logo: [
      publicImg('logos/best-me_sm.png'),
      publicImg('logos/best-me.png'),
      publicImg('logos/best-me@2x.png'),
    ],
  },
  'reps-rest': {
    title: 'Reps & Rest',
    types: ['app'],
    logo: [
      publicImg('logos/reps-rest_sm.png'),
      publicImg('logos/reps-rest.png'),
      publicImg('logos/reps-rest@2x.png'),
    ],
  },
  'ally-2': {
    title: 'Ally 2.0',
    types: ['landing'],
    logo: commonLogo.ally,
  },
  'help-ai': {
    title: 'Help AI',
    types: ['app'],
    logo: [
      publicImg('logos/help-ai_sm.png'),
      publicImg('logos/help-ai.png'),
      publicImg('logos/help-ai@2x.png'),
    ],
  },
  'strongher-cms': {
    title: 'StrongHer CMS',
    types: ['admin', 'app'],
    logo: commonLogo.strongher,
  },
  pridefit: {
    title: 'Pridefit',
    types: ['app'],
    logo: commonLogo.pridefit,
  },
  'ally-cms': {
    title: 'Ally CMS',
    types: ['admin', 'app'],
    logo: [
      publicImg('logos/ally-second_sm.png'),
      publicImg('logos/ally-second.png'),
      publicImg('logos/ally-second@2x.png'),
    ],
  },
  'pridefit-cms': {
    title: 'Pridefit CMS',
    types: ['admin', 'app'],
    logo: commonLogo.pridefit,
  },
  'vibe-media': {
    title: 'Vibe Media',
    types: ['landing'],
    logo: [
      publicImg('logos/vibe-media_sm.png'),
      publicImg('logos/vibe-media.png'),
      publicImg('logos/vibe-media@2x.png'),
    ],
  },
  madfit: {
    title: 'MadFit',
    types: ['landing', 'app'],
    logo: commonLogo.madfit,
  },
  'madfit-cms': {
    title: 'MadFit CMS',
    types: ['admin', 'app'],
    logo: commonLogo.madfit,
  },
  tradease: {
    title: 'Tradease',
    types: ['site', 'app'],
    logo: [
      publicImg('logos/tradease_sm.png'),
      publicImg('logos/tradease.png'),
      publicImg('logos/tradease@2x.png'),
    ],
  },
  't1-online': {
    types: ['app'],
    mobileApp: true,
    logo: [
      publicImg('logos/t1_sm.png'),
      publicImg('logos/t1.png'),
      publicImg('logos/t1@2x.png'),
    ],
  },
  'road-ninja-landing': {
    title: 'Road Ninja Landing',
    types: ['landing'],
    logo: commonLogo.roadNinja,
  },
  'road-ninja': {
    title: 'Road Ninja',
    types: ['site', 'app'],
    logo: commonLogo.roadNinja,
  },
  celebration: {
    title: 'Сelebration',
    types: ['app'],
    logo: [
      publicImg('logos/celebration_sm.png'),
      publicImg('logos/celebration.png'),
      publicImg('logos/celebration@2x.png'),
    ],
  },
  ally: {
    title: 'Ally',
    types: ['landing'],
    logo: commonLogo.ally,
  },
  'present-me-landing': {
    title: 'Present.me Landing',
    types: ['landing'],
    logo: commonLogo.presentMe,
  },
  'present-me-portal': {
    title: 'Present.me Portal',
    types: ['admin', 'app'],
    logo: commonLogo.presentMe,
  },
  'present-me': {
    title: 'Present.me',
    types: ['app'],
    logo: commonLogo.presentMe,
  },
  dropdrone: {
    title: 'Dropdrone',
    types: ['site'],
    logo: [
      publicImg('logos/dropdrone_sm.png'),
      publicImg('logos/dropdrone.png'),
      publicImg('logos/dropdrone@2x.png'),
    ],
  },
  'just-hatched': {
    title: 'Just Hatched',
    types: ['landing'],
    logo: [
      publicImg('logos/just-hatched_sm.png'),
      publicImg('logos/just-hatched.png'),
      publicImg('logos/just-hatched@2x.png'),
    ],
  },
  uls: {
    title: 'Vaillant United Login System',
    types: ['app'],
    logo: commonLogo.vaillant,
  },
  'proximal-coffee': {
    title: 'Proximal Coffee',
    types: ['landing'],
    logo: [
      publicImg('logos/proximal-coffee_sm.png'),
      publicImg('logos/proximal-coffee.png'),
      publicImg('logos/proximal-coffee@2x.png'),
    ],
  },
  embp: {
    types: ['admin', 'app'],
    logo: [
      publicImg('logos/vtb_sm.png'),
      publicImg('logos/vtb.png'),
      publicImg('logos/vtb@2x.png'),
    ],
  },
  '7glyphs-lite': {
    title: '7 glyphs Lite',
    types: ['landing'],
    logo: commonLogo.sevenGlyphs,
  },
  'melissa-chalmers': {
    title: 'Melissa Chalmers',
    types: ['landing'],
    logo: commonLogo.strongher,
  },
  foodprint: {
    title: 'Foodprint',
    types: ['app'],
    mobileApp: true,
    logo: commonLogo.foodprint,
  },
  'foodprint-portal': {
    title: 'Foodprint Portal',
    types: ['admin', 'app'],
    logo: commonLogo.foodprint,
  },
  'foodprint-landing': {
    title: 'Foodprint Landing',
    types: ['landing'],
    logo: commonLogo.foodprint,
  },
  sds: {
    title: 'Vaillant Sales Digital System',
    types: ['app'],
    logo: commonLogo.vaillant,
  },
  strongher: {
    title: 'StrongHer',
    types: ['site', 'app'],
    logo: commonLogo.strongher,
  },
  '7glyphs-2': {
    title: '7 glyphs 2.0',
    types: ['site'],
    logo: commonLogo.sevenGlyphs,
  },
  'rogue-travel': {
    title: 'Rogue Travel',
    types: ['site', 'app'],
    logo: [
      publicImg('logos/rogue-travel_sm.png'),
      publicImg('logos/rogue-travel.png'),
      publicImg('logos/rogue-travel@2x.png'),
    ],
  },
  'quarry-trucks': {
    title: 'Quarry Trucks',
    types: ['app'],
    logo: [
      publicImg('logos/querry-trucks_sm.png'),
      publicImg('logos/querry-trucks.png'),
      publicImg('logos/querry-trucks@2x.png'),
    ],
  },
  'service-packages': {
    title: 'Service Packages',
    types: ['landing'],
    logo: commonLogo.sevenGlyphs,
  },
  '12-saffron': {
    title: '12 Saffron',
    types: ['landing'],
    logo: [
      publicImg('logos/12-saffron_sm.png'),
      publicImg('logos/12-saffron.png'),
      publicImg('logos/12-saffron@2x.png'),
    ],
  },
  'whip-around': {
    title: 'Whip Around',
    types: ['admin'],
    logo: [
      publicImg('logos/whip-around_sm.png'),
      publicImg('logos/whip-around.png'),
      publicImg('logos/whip-around@2x.png'),
    ],
  },
  'lazyaz-dashboard': {
    title: 'LazyAz Dashboard',
    types: ['admin'],
    logo: commonLogo.lazyaz,
  },
  lazyaz: {
    title: 'LazyAz',
    types: ['site', 'app'],
    logo: commonLogo.lazyaz,
  },
  '7glyphs': {
    title: '7 glyphs',
    types: ['site'],
    logo: commonLogo.sevenGlyphs,
  },
  msp: {
    types: ['site', 'app'],
    logo: [
      publicImg('logos/msp_sm.png'),
      publicImg('logos/msp.png'),
      publicImg('logos/msp@2x.png'),
    ],
  },
}

const PROJECTS = (Object.keys(PROJECT_META) as TProjectName[]).map(name => ({
  name,
  ...PROJECT_META[name],
  ...projectSummaries[name],
}))

export default PROJECTS
