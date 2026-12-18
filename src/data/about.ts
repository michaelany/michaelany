import {differenceInYears} from 'date-fns'
import {
  SurfingRounded as SurfingIcon,
  SchoolRounded as SchoolIcon,
  CoffeeMakerRounded as CoffeeMakerIcon,
  FavoriteRounded as FavoriteIcon,
  DashboardCustomizeRounded as DashboardCustomizeIcon,
  LogoDevRounded as LogoDevIcon,
  AutoStoriesRounded as AutoStoriesIcon,
  CodeRounded as CodeIcon,
  SquareFootRounded as SquareFootIcon,
  CenterFocusStrongRounded as CenterFocusStrongIcon,
  BusinessCenterRounded as BusinessCenterIcon,
  ExploreRounded as ExploreIcon,
  VideoCameraFrontRounded as VideoCameraFrontIcon,
  TheaterComedyRounded as TheaterComedyIcon,
  PersonPinCircleRounded as PersonPinCircleIcon,
  SportsEsportsRounded as SportsEsportsIcon,
} from '@mui/icons-material'

import {FIRST_WEBSITE_AGE, YEARS_OF_EXPERIENCE, TODAY} from '#utils/constants'
import {PROJECTS_COUNT} from './projectCounts'
import {CONTACT_LINK} from './common'
import {TECHNOLOGY_TITLE} from './technologyMeta'
import type {IFeature} from '#utils/types'

const COUNTRIES_VISITED = [
  {key: 'abkhazia', flag: '🏳️'},
  {key: 'albania', flag: '🇦🇱'},
  {key: 'australia', flag: '🇦🇺'},
  {key: 'belarus', flag: '🇧🇾'},
  {key: 'bosniaHerzegovina', flag: '🇧🇦'},
  {key: 'china', flag: '🇨🇳'},
  {key: 'cyprus', flag: '🇨🇾'},
  {key: 'czechRepublic', flag: '🇨🇿'},
  {key: 'egypt', flag: '🇪🇬'},
  {key: 'france', flag: '🇫🇷'},
  {key: 'germany', flag: '🇩🇪'},
  {key: 'greece', flag: '🇬🇷'},
  {key: 'italy', flag: '🇮🇹'},
  {key: 'japan', flag: '🇯🇵'},
  {key: 'latvia', flag: '🇱🇻'},
  {key: 'maldives', flag: '🇲🇻'},
  {key: 'montenegro', flag: '🇲🇪'},
  {key: 'newZealand', flag: '🇳🇿'},
  {key: 'russia', flag: '🇷🇺'},
  {key: 'serbia', flag: '🇷🇸'},
  {key: 'spain', flag: '🇪🇸'},
  {key: 'sriLanka', flag: '🇱🇰'},
  {key: 'thailand', flag: '🇹🇭'},
  {key: 'turkey', flag: '🇹🇷'},
  {key: 'ukraine', flag: '🇺🇦'},
  {key: 'vaticanCity', flag: '🇻🇦'},
]

const ABOUT_FEATURES = [
  {
    tKey: 'projects',
    Icon: DashboardCustomizeIcon,
    labelValues: [PROJECTS_COUNT],
    textValues: ['title.portfolio'],
  },
  {
    tKey: 'position',
    Icon: CodeIcon,
  },
  {
    tKey: 'experience',
    Icon: BusinessCenterIcon,
    labelValues: [YEARS_OF_EXPERIENCE],
    textValues: [FIRST_WEBSITE_AGE],
  },
  {
    tKey: 'organizing',
    Icon: CenterFocusStrongIcon,
  },
  {
    tKey: 'programming',
    Icon: LogoDevIcon,
    textValues: [TECHNOLOGY_TITLE.js, TECHNOLOGY_TITLE.css],
  },
  {
    tKey: 'blogger',
    Icon: VideoCameraFrontIcon,
    labelValues: [CONTACT_LINK.youTube.title],
    textValues: [CONTACT_LINK.youTube.title],
  },
  {
    tKey: 'growing',
    Icon: AutoStoriesIcon,
  },
  {
    tKey: 'perfect',
    Icon: SquareFootIcon,
  },
  {
    tKey: 'education',
    Icon: SchoolIcon,
  },
  {
    tKey: 'actor',
    Icon: TheaterComedyIcon,
    textValues: [TECHNOLOGY_TITLE.js],
  },
  {
    tKey: 'geek',
    Icon: SportsEsportsIcon,
    textValues: ['digital', 'Nintendo', 'Mario', 'Zelda'],
  },
  {
    tKey: 'sport',
    Icon: SurfingIcon,
  },
  {
    tKey: 'resident',
    Icon: PersonPinCircleIcon,
    textValues: [
      differenceInYears(TODAY, new Date(2023, 3)),
      'Software Engineer',
    ],
  },
  {
    tKey: 'travel',
    Icon: ExploreIcon,
    textValues: [COUNTRIES_VISITED.length],
  },
  {
    tKey: 'love',
    Icon: FavoriteIcon,
    textValues: [differenceInYears(TODAY, new Date(2013, 1))],
  },
  {
    tKey: 'coffee',
    Icon: CoffeeMakerIcon,
    textValues: [TECHNOLOGY_TITLE.coffee],
  },
] as const satisfies IFeature[]

export {ABOUT_FEATURES, COUNTRIES_VISITED}
