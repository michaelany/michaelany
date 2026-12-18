import {
  SpeedRounded as SpeedIcon,
  ConstructionRounded as ConstructionIcon,
  AccountTreeRounded as AccountTreeIcon,
  DevicesRounded as DevicesIcon,
  AutoFixHighRounded as AutoFixHighIcon,
  ViewQuiltRounded as ViewQuiltIcon,
  GroupsRounded as GroupsIcon,
  ChecklistRounded as ChecklistIcon,
  ScienceRounded as ScienceIcon,
  DesignServicesRounded as DesignServicesIcon,
  ExtensionRounded as ExtensionIcon,
  DnsRounded as DnsIcon,
  MovieRounded as MovieIcon,
  HubRounded as HubIcon,
  AnimationRounded as AnimationIcon,
  PermMediaRounded as PermMediaIcon,
  SmartToyRounded as SmartToyIcon,
  IntegrationInstructionsRounded as IntegrationInstructionsIcon,
  PublishedWithChangesRounded as PublishedWithChangesIcon,
  AssignmentTurnedInRounded as AssignmentTurnedInIcon,
} from '@mui/icons-material'

import {CONTACT_LINK, FEATURE} from './common'
import {TECHNOLOGY_TITLE} from './technologyMeta'
import type {IFeature} from '#utils/types'

const SKILLS = [
  {
    tKey: 'interface',
    Icon: ViewQuiltIcon,
    textValues: ['SEO'],
  },
  {
    tKey: 'performance',
    Icon: SpeedIcon,
    textValues: [
      'ES6-ES15',
      `${TECHNOLOGY_TITLE.ts} 6`,
      `${TECHNOLOGY_TITLE.react} 19 (Hooks)`,
      'Vue 3 (Composition API)',
      `${TECHNOLOGY_TITLE.css} Grid`,
    ],
  },
  {
    tKey: 'architecture',
    textValues: ['Feature-Sliced Design', 'SOLID'],
    Icon: AccountTreeIcon,
  },
  {
    tKey: 'code',
    Icon: AutoFixHighIcon,
    textValues: [
      TECHNOLOGY_TITLE.eslint,
      TECHNOLOGY_TITLE.prettier,
      'DRY',
      'KISS',
      'YAGNI',
    ],
  },
  {
    tKey: 'state',
    Icon: HubIcon,
    textValues: ['URL'],
  },
  {
    tKey: 'tools',
    Icon: ConstructionIcon,
    textValues: [TECHNOLOGY_TITLE.react],
  },
  {
    tKey: 'patterns',
    Icon: ExtensionIcon,
  },
  {
    tKey: 'server',
    Icon: DnsIcon,
  },
  {
    tKey: 'markup',
    labelValues: [FEATURE.pixelPerfect],
    textValues: [TECHNOLOGY_TITLE.css, TECHNOLOGY_TITLE.html],
    Icon: DesignServicesIcon,
  },
  {
    tKey: 'responsive',
    Icon: DevicesIcon,
    textValues: ['desktop/mobile first'],
  },
  {
    tKey: 'animation',
    Icon: AnimationIcon,
    textValues: [
      TECHNOLOGY_TITLE.js,
      TECHNOLOGY_TITLE.css,
      TECHNOLOGY_TITLE.svg,
      'WebGL',
      TECHNOLOGY_TITLE.gsap,
      TECHNOLOGY_TITLE.motion,
      TECHNOLOGY_TITLE.threejs,
    ],
  },
  {
    tKey: 'media',
    Icon: PermMediaIcon,
    textValues: [TECHNOLOGY_TITLE.sketch, TECHNOLOGY_TITLE.figma],
  },
  {
    tKey: 'test',
    Icon: ScienceIcon,
    textValues: [
      TECHNOLOGY_TITLE.vitest,
      TECHNOLOGY_TITLE.playwright,
      FEATURE.ab,
      'Lighthouse',
      'Core Web Vitals',
    ],
  },
  {
    tKey: 'ai',
    Icon: SmartToyIcon,
    textValues: [
      TECHNOLOGY_TITLE.codex,
      TECHNOLOGY_TITLE.claudecode,
      FEATURE.mcp,
    ],
  },
  {
    tKey: 'integrations',
    Icon: IntegrationInstructionsIcon,
    textValues: [
      FEATURE.headlessCms,
      'SDK',
      'API',
      TECHNOLOGY_TITLE.strapi,
      TECHNOLOGY_TITLE.storyblok,
      TECHNOLOGY_TITLE.stripe,
      TECHNOLOGY_TITLE.airwallex,
      TECHNOLOGY_TITLE.amplitude,
      TECHNOLOGY_TITLE.firebase,
      'Google',
    ],
  },
  {
    tKey: 'cicd',
    Icon: PublishedWithChangesIcon,
    labelValues: ['CI/CD'],
    textValues: [
      'CI/CD',
      TECHNOLOGY_TITLE.github,
      TECHNOLOGY_TITLE.cloudflare,
      TECHNOLOGY_TITLE.azure,
      TECHNOLOGY_TITLE.vercel,
      TECHNOLOGY_TITLE.aws,
    ],
  },
  {
    tKey: 'tasks',
    textValues: ['Kanban/Scrum', 'GTD'],
    Icon: ChecklistIcon,
  },
  {
    tKey: 'ownership',
    Icon: AssignmentTurnedInIcon,
  },
  {
    tKey: 'mentor',
    Icon: GroupsIcon,
  },
  {
    tKey: 'blog',
    labelValues: [CONTACT_LINK.youTube.title],
    Icon: MovieIcon,
  },
] as const satisfies IFeature[]

export default SKILLS
