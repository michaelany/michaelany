import {CAREER_START_PARTS} from '#utils/constants'
import {COMPANY, CONTACT_LINK, FEATURE} from './common'
import type {IPeriod} from '#utils/types'

interface IStep {
  period: IPeriod
  values?: (string | number)[]
}

const TIMELINE_STEPS: IStep[] = [
  {
    period: {
      from: {
        tKey: 'september',
        year: 2002,
      },
      to: {
        tKey: 'october',
        year: 2008,
      },
    },
    values: [COMPANY.mVideo.title],
  },
  {
    period: {
      from: {
        tKey: 'october',
        year: 2008,
      },
      to: {
        tKey: 'may',
        year: 2010,
      },
    },
    values: [COMPANY.mVideo.title],
  },
  {
    period: {
      from: {
        tKey: 'may',
        year: 2010,
      },
      to: {
        tKey: 'june',
        year: 2014,
      },
    },
  },
  {
    period: {
      from: {
        tKey: 'june',
        year: 2014,
      },
      to: {
        tKey: CAREER_START_PARTS[0],
        year: CAREER_START_PARTS[1],
      },
    },
  },
  {
    period: {
      from: {
        tKey: CAREER_START_PARTS[0],
        year: CAREER_START_PARTS[1],
      },
    },
    values: [COMPANY.everpoint.title],
  },
  {
    period: {
      from: {
        tKey: CAREER_START_PARTS[0],
        year: CAREER_START_PARTS[1],
      },
      to: {
        tKey: 'november',
        year: 2016,
      },
    },
    values: [COMPANY.everpoint.title],
  },
  {
    period: {
      from: {
        tKey: 'november',
        year: 2016,
      },
    },
    values: [COMPANY.everpoint.title],
  },
  {
    period: {
      from: {
        tKey: 'november',
        year: 2016,
      },
      to: {
        tKey: 'april',
        year: 2017,
      },
    },
    values: [COMPANY.everpoint.title, COMPANY.sevenGlyphs.title],
  },
  {
    period: {
      from: {
        tKey: 'april',
        year: 2017,
      },
    },
    values: [
      COMPANY.sevenGlyphs.title,
      COMPANY.everpoint.title,
      COMPANY.sevenGlyphs.title,
    ],
  },
  {
    period: {
      from: {
        tKey: 'april',
        year: 2017,
      },
      to: {
        tKey: 'april',
        year: 2018,
      },
    },
    values: [COMPANY.sevenGlyphs.title],
  },
  {
    period: {
      from: {
        tKey: 'april',
        year: 2018,
      },
    },
    values: [COMPANY.sevenGlyphs.title, COMPANY.t1.title],
  },
  {
    period: {
      from: {
        tKey: 'april',
        year: 2018,
      },
      to: {
        tKey: 'january',
        year: 2019,
      },
    },
    values: [COMPANY.t1.title],
  },
  {
    period: {
      from: {
        tKey: 'january',
        year: 2019,
      },
    },
    values: [COMPANY.t1.title],
  },
  {
    period: {
      from: {
        tKey: 'january',
        year: 2019,
      },
      to: {
        tKey: 'february',
        year: 2020,
      },
    },
    values: [COMPANY.t1.title],
  },
  {
    period: {
      from: {
        tKey: 'february',
        year: 2020,
      },
    },
    values: [COMPANY.t1.title],
  },
  {
    period: {
      from: {
        tKey: 'february',
        year: 2020,
      },
      to: {
        tKey: 'march',
        year: 2021,
      },
    },
    values: [COMPANY.t1.title, COMPANY.sevenGlyphs.title],
  },
  {
    period: {
      from: {
        tKey: 'march',
        year: 2021,
      },
      to: {
        tKey: 'january',
        year: 2022,
      },
    },
    values: [FEATURE.appStore, FEATURE.googlePlay],
  },
  {
    period: {
      from: {
        tKey: 'january',
        year: 2022,
      },
    },
    values: [COMPANY.sevenGlyphs.title, COMPANY.t1.title],
  },
  {
    period: {
      from: {
        tKey: 'january',
        year: 2022,
      },
      to: {
        tKey: 'march',
        year: 2022,
      },
    },
    values: [COMPANY.sevenGlyphs.title, COMPANY.t1.title],
  },
  {
    period: {
      from: {
        tKey: 'march',
        year: 2022,
      },
      to: {
        tKey: 'april',
        year: 2023,
      },
    },
    values: [COMPANY.sevenGlyphs.title, CONTACT_LINK.youTube.title],
  },
  {
    period: {
      from: {
        tKey: 'april',
        year: 2023,
      },
      to: {
        tKey: 'march',
        year: 2024,
      },
    },
    values: [COMPANY.sevenGlyphs.title, CONTACT_LINK.youTube.title],
  },
  {
    period: {
      from: {
        tKey: 'march',
        year: 2024,
      },
      to: {
        tKey: 'june',
        year: 2024,
      },
    },
    values: [
      COMPANY.sevenGlyphs.title,
      COMPANY.goRentals.title,
      COMPANY.sevenGlyphs.title,
    ],
  },
  {
    period: {
      from: {
        tKey: 'june',
        year: 2024,
      },
    },
    values: [COMPANY.goRentals.title, 'Straight to Residence Visa'],
  },
]

export default TIMELINE_STEPS
