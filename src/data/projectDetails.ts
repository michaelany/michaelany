import {publicImg} from '#utils/helpers'
import {COMPANY, FEATURE} from './common'
import {TECHNOLOGY_TITLE} from './technologyMeta'
import type {TProjectName, IProject, IProjectSummary} from '#utils/types'

const PROJECT_DETAILS: Record<
  TProjectName,
  Omit<IProject, keyof IProjectSummary>
> = {
  'go-rentals': {
    url: 'https://www.gorentals.co.nz',
    tools: [
      'js',
      'vue',
      'nuxt',
      'html',
      'sass',
      'tailwind',
      'storyblok',
      'strapi',
      'convert',
      'npm',
      'cypress',
      'wordpress',
    ],
    year: 2025,
    descriptionValues: [
      TECHNOLOGY_TITLE.nuxt,
      TECHNOLOGY_TITLE.vue,
      TECHNOLOGY_TITLE.tailwind,
      TECHNOLOGY_TITLE.wordpress,
      FEATURE.headlessCms,
      TECHNOLOGY_TITLE.storyblok,
      FEATURE.seo,
      'E2E',
      TECHNOLOGY_TITLE.cypress,
      FEATURE.mcp,
    ],
    images: {
      desktop: [
        [
          publicImg('projects/go-rentals-desktop-first.webp'),
          publicImg('projects/go-rentals-desktop-first@2x.webp'),
        ],
        [
          publicImg('projects/go-rentals-desktop-second.webp'),
          publicImg('projects/go-rentals-desktop-second@2x.webp'),
        ],
        [
          publicImg('projects/go-rentals-desktop-third.webp'),
          publicImg('projects/go-rentals-desktop-third@2x.webp'),
        ],
        [
          publicImg('projects/go-rentals-desktop-fourth.webp'),
          publicImg('projects/go-rentals-desktop-fourth@2x.webp'),
        ],
        [
          publicImg('projects/go-rentals-desktop-fifth.webp'),
          publicImg('projects/go-rentals-desktop-fifth@2x.webp'),
        ],
        [
          publicImg('projects/go-rentals-desktop-sixth.webp'),
          publicImg('projects/go-rentals-desktop-sixth@2x.webp'),
        ],
        [
          publicImg('projects/go-rentals-desktop-seventh.webp'),
          publicImg('projects/go-rentals-desktop-seventh@2x.webp'),
        ],
        [
          publicImg('projects/go-rentals-desktop-eighth.webp'),
          publicImg('projects/go-rentals-desktop-eighth@2x.webp'),
        ],
      ],
      mobile: [
        [
          publicImg('projects/go-rentals-mobile-first.webp'),
          publicImg('projects/go-rentals-mobile-first@2x.webp'),
        ],
        [
          publicImg('projects/go-rentals-mobile-second.webp'),
          publicImg('projects/go-rentals-mobile-second@2x.webp'),
        ],
        [
          publicImg('projects/go-rentals-mobile-third.webp'),
          publicImg('projects/go-rentals-mobile-third@2x.webp'),
        ],
        [
          publicImg('projects/go-rentals-mobile-fourth.webp'),
          publicImg('projects/go-rentals-mobile-fourth@2x.webp'),
        ],
        [
          publicImg('projects/go-rentals-mobile-fifth.webp'),
          publicImg('projects/go-rentals-mobile-fifth@2x.webp'),
        ],
        [
          publicImg('projects/go-rentals-mobile-sixth.webp'),
          publicImg('projects/go-rentals-mobile-sixth@2x.webp'),
        ],
        [
          publicImg('projects/go-rentals-mobile-seventh.webp'),
          publicImg('projects/go-rentals-mobile-seventh@2x.webp'),
        ],
        [
          publicImg('projects/go-rentals-mobile-eighth.webp'),
          publicImg('projects/go-rentals-mobile-eighth@2x.webp'),
        ],
      ],
    },
  },
  'madfit-2': {
    url: 'https://maddielymburner.co',
    details: 'https://7glyphs.com/portfolio/projects/madfit-website',
    tools: [
      'js',
      'react',
      'next',
      'html',
      'sass',
      'bem',
      'gsap',
      'stripe',
      'pnpm',
    ],
    year: 2025,
    descriptionValues: [
      TECHNOLOGY_TITLE.next,
      FEATURE.pixelPerfect,
      TECHNOLOGY_TITLE.stripe,
    ],
    images: {
      desktop: [
        [
          publicImg('projects/madfit-2-desktop-first.webp'),
          publicImg('projects/madfit-2-desktop-first@2x.webp'),
        ],
        [
          publicImg('projects/madfit-2-desktop-second.webp'),
          publicImg('projects/madfit-2-desktop-second@2x.webp'),
        ],
        [
          publicImg('projects/madfit-2-desktop-third.webp'),
          publicImg('projects/madfit-2-desktop-third@2x.webp'),
        ],
        [
          publicImg('projects/madfit-2-desktop-fourth.webp'),
          publicImg('projects/madfit-2-desktop-fourth@2x.webp'),
        ],
        [
          publicImg('projects/madfit-2-desktop-fifth.webp'),
          publicImg('projects/madfit-2-desktop-fifth@2x.webp'),
        ],
        [
          publicImg('projects/madfit-2-desktop-sixth.webp'),
          publicImg('projects/madfit-2-desktop-sixth@2x.webp'),
        ],
        [
          publicImg('projects/madfit-2-desktop-seventh.webp'),
          publicImg('projects/madfit-2-desktop-seventh@2x.webp'),
        ],
        [
          publicImg('projects/madfit-2-desktop-eighth.webp'),
          publicImg('projects/madfit-2-desktop-eighth@2x.webp'),
        ],
      ],
      mobile: [
        [
          publicImg('projects/madfit-2-mobile-first.webp'),
          publicImg('projects/madfit-2-mobile-first@2x.webp'),
        ],
        [
          publicImg('projects/madfit-2-mobile-second.webp'),
          publicImg('projects/madfit-2-mobile-second@2x.webp'),
        ],
        [
          publicImg('projects/madfit-2-mobile-third.webp'),
          publicImg('projects/madfit-2-mobile-third@2x.webp'),
        ],
        [
          publicImg('projects/madfit-2-mobile-fourth.webp'),
          publicImg('projects/madfit-2-mobile-fourth@2x.webp'),
        ],
        [
          publicImg('projects/madfit-2-mobile-fifth.webp'),
          publicImg('projects/madfit-2-mobile-fifth@2x.webp'),
        ],
        [
          publicImg('projects/madfit-2-mobile-sixth.webp'),
          publicImg('projects/madfit-2-mobile-sixth@2x.webp'),
        ],
        [
          publicImg('projects/madfit-2-mobile-seventh.webp'),
          publicImg('projects/madfit-2-mobile-seventh@2x.webp'),
        ],
        [
          publicImg('projects/madfit-2-mobile-eighth.webp'),
          publicImg('projects/madfit-2-mobile-eighth@2x.webp'),
        ],
      ],
    },
  },
  'best-me': {
    url: 'https://bestme-ai.com/',
    details: 'https://7glyphs.com/portfolio/projects/bestme',
    tools: [
      'js',
      'react',
      'html',
      'sass',
      'bem',
      'mui',
      'stripe',
      'airwallex',
      'firebase',
      'amplitude',
      'vite',
      'pnpm',
    ],
    year: 2025,
    descriptionValues: [
      TECHNOLOGY_TITLE.react,
      'OpenAI',
      'JSON',
      TECHNOLOGY_TITLE.mui,
      FEATURE.ab,
      TECHNOLOGY_TITLE.amplitude,
      TECHNOLOGY_TITLE.stripe,
      TECHNOLOGY_TITLE.airwallex,
    ],
    images: {
      desktop: [
        [
          publicImg('projects/best-me-desktop-first.webp'),
          publicImg('projects/best-me-desktop-first@2x.webp'),
        ],
        [
          publicImg('projects/best-me-desktop-second.webp'),
          publicImg('projects/best-me-desktop-second@2x.webp'),
        ],
        [
          publicImg('projects/best-me-desktop-third.webp'),
          publicImg('projects/best-me-desktop-third@2x.webp'),
        ],
        [
          publicImg('projects/best-me-desktop-fourth.webp'),
          publicImg('projects/best-me-desktop-fourth@2x.webp'),
        ],
        [
          publicImg('projects/best-me-desktop-fifth.webp'),
          publicImg('projects/best-me-desktop-fifth@2x.webp'),
        ],
        [
          publicImg('projects/best-me-desktop-sixth.webp'),
          publicImg('projects/best-me-desktop-sixth@2x.webp'),
        ],
        [
          publicImg('projects/best-me-desktop-seventh.webp'),
          publicImg('projects/best-me-desktop-seventh@2x.webp'),
        ],
        [
          publicImg('projects/best-me-desktop-eighth.webp'),
          publicImg('projects/best-me-desktop-eighth@2x.webp'),
        ],
      ],
      mobile: [
        [
          publicImg('projects/best-me-mobile-first.webp'),
          publicImg('projects/best-me-mobile-first@2x.webp'),
        ],
        [
          publicImg('projects/best-me-mobile-second.webp'),
          publicImg('projects/best-me-mobile-second@2x.webp'),
        ],
        [
          publicImg('projects/best-me-mobile-third.webp'),
          publicImg('projects/best-me-mobile-third@2x.webp'),
        ],
        [
          publicImg('projects/best-me-mobile-fourth.webp'),
          publicImg('projects/best-me-mobile-fourth@2x.webp'),
        ],
        [
          publicImg('projects/best-me-mobile-fifth.webp'),
          publicImg('projects/best-me-mobile-fifth@2x.webp'),
        ],
        [
          publicImg('projects/best-me-mobile-sixth.webp'),
          publicImg('projects/best-me-mobile-sixth@2x.webp'),
        ],
        [
          publicImg('projects/best-me-mobile-seventh.webp'),
          publicImg('projects/best-me-mobile-seventh@2x.webp'),
        ],
        [
          publicImg('projects/best-me-mobile-eighth.webp'),
          publicImg('projects/best-me-mobile-eighth@2x.webp'),
        ],
      ],
    },
  },
  'reps-rest': {
    details: 'https://7glyphs.com/portfolio/projects/repsandrest',
    tools: [
      'ts',
      'react',
      'tanstack',
      'zustand',
      'html',
      'sass',
      'bem',
      'mui',
      'stripe',
      'vite',
      'pnpm',
    ],
    year: 2024,
    descriptionValues: [
      TECHNOLOGY_TITLE.ts,
      TECHNOLOGY_TITLE.react,
      TECHNOLOGY_TITLE.tanstack,
      TECHNOLOGY_TITLE.zustand,
      FEATURE.pixelPerfect,
      'IndexedDB',
      FEATURE.pwa,
      TECHNOLOGY_TITLE.stripe,
    ],
    images: {
      desktop: [
        [
          publicImg('projects/reps-rest-desktop-first.webp'),
          publicImg('projects/reps-rest-desktop-first@2x.webp'),
        ],
        [
          publicImg('projects/reps-rest-desktop-second.webp'),
          publicImg('projects/reps-rest-desktop-second@2x.webp'),
        ],
        [
          publicImg('projects/reps-rest-desktop-third.webp'),
          publicImg('projects/reps-rest-desktop-third@2x.webp'),
        ],
        [
          publicImg('projects/reps-rest-desktop-fourth.webp'),
          publicImg('projects/reps-rest-desktop-fourth@2x.webp'),
        ],
        [
          publicImg('projects/reps-rest-desktop-fifth.webp'),
          publicImg('projects/reps-rest-desktop-fifth@2x.webp'),
        ],
        [
          publicImg('projects/reps-rest-desktop-sixth.webp'),
          publicImg('projects/reps-rest-desktop-sixth@2x.webp'),
        ],
        [
          publicImg('projects/reps-rest-desktop-seventh.webp'),
          publicImg('projects/reps-rest-desktop-seventh@2x.webp'),
        ],
        [
          publicImg('projects/reps-rest-desktop-eighth.webp'),
          publicImg('projects/reps-rest-desktop-eighth@2x.webp'),
        ],
      ],
      mobile: [
        [
          publicImg('projects/reps-rest-mobile-first.webp'),
          publicImg('projects/reps-rest-mobile-first@2x.webp'),
        ],
        [
          publicImg('projects/reps-rest-mobile-second.webp'),
          publicImg('projects/reps-rest-mobile-second@2x.webp'),
        ],
        [
          publicImg('projects/reps-rest-mobile-third.webp'),
          publicImg('projects/reps-rest-mobile-third@2x.webp'),
        ],
        [
          publicImg('projects/reps-rest-mobile-fourth.webp'),
          publicImg('projects/reps-rest-mobile-fourth@2x.webp'),
        ],
        [
          publicImg('projects/reps-rest-mobile-fifth.webp'),
          publicImg('projects/reps-rest-mobile-fifth@2x.webp'),
        ],
        [
          publicImg('projects/reps-rest-mobile-sixth.webp'),
          publicImg('projects/reps-rest-mobile-sixth@2x.webp'),
        ],
        [
          publicImg('projects/reps-rest-mobile-seventh.webp'),
          publicImg('projects/reps-rest-mobile-seventh@2x.webp'),
        ],
        [
          publicImg('projects/reps-rest-mobile-eighth.webp'),
          publicImg('projects/reps-rest-mobile-eighth@2x.webp'),
        ],
      ],
    },
  },
  'ally-2': {
    url: 'https://ally.ninja',
    details: 'https://7glyphs.com/portfolio/projects/allyproweb',
    tools: ['js', 'preact', 'html', 'sass', 'bem', 'gsap', 'vite', 'pnpm'],
    year: 2024,
    textValues: [FEATURE.nintendoAmiibo],
    descriptionValues: [
      TECHNOLOGY_TITLE.preact,
      FEATURE.pixelPerfect,
      TECHNOLOGY_TITLE.html,
      TECHNOLOGY_TITLE.css,
      'Mario',
    ],
    images: {
      desktop: [
        [
          publicImg('projects/ally-2-desktop-first.webp'),
          publicImg('projects/ally-2-desktop-first@2x.webp'),
        ],
        [
          publicImg('projects/ally-2-desktop-second.webp'),
          publicImg('projects/ally-2-desktop-second@2x.webp'),
        ],
        [
          publicImg('projects/ally-2-desktop-third.webp'),
          publicImg('projects/ally-2-desktop-third@2x.webp'),
        ],
        [
          publicImg('projects/ally-2-desktop-fourth.webp'),
          publicImg('projects/ally-2-desktop-fourth@2x.webp'),
        ],
        [
          publicImg('projects/ally-2-desktop-fifth.webp'),
          publicImg('projects/ally-2-desktop-fifth@2x.webp'),
        ],
        [
          publicImg('projects/ally-2-desktop-sixth.webp'),
          publicImg('projects/ally-2-desktop-sixth@2x.webp'),
        ],
        [
          publicImg('projects/ally-2-desktop-seventh.webp'),
          publicImg('projects/ally-2-desktop-seventh@2x.webp'),
        ],
        [
          publicImg('projects/ally-2-desktop-eighth.webp'),
          publicImg('projects/ally-2-desktop-eighth@2x.webp'),
        ],
      ],
      mobile: [
        [
          publicImg('projects/ally-2-mobile-first.webp'),
          publicImg('projects/ally-2-mobile-first@2x.webp'),
        ],
        [
          publicImg('projects/ally-2-mobile-second.webp'),
          publicImg('projects/ally-2-mobile-second@2x.webp'),
        ],
        [
          publicImg('projects/ally-2-mobile-third.webp'),
          publicImg('projects/ally-2-mobile-third@2x.webp'),
        ],
        [
          publicImg('projects/ally-2-mobile-fourth.webp'),
          publicImg('projects/ally-2-mobile-fourth@2x.webp'),
        ],
        [
          publicImg('projects/ally-2-mobile-fifth.webp'),
          publicImg('projects/ally-2-mobile-fifth@2x.webp'),
        ],
        [
          publicImg('projects/ally-2-mobile-sixth.webp'),
          publicImg('projects/ally-2-mobile-sixth@2x.webp'),
        ],
        [
          publicImg('projects/ally-2-mobile-seventh.webp'),
          publicImg('projects/ally-2-mobile-seventh@2x.webp'),
        ],
        [
          publicImg('projects/ally-2-mobile-eighth.webp'),
          publicImg('projects/ally-2-mobile-eighth@2x.webp'),
        ],
      ],
    },
  },
  'help-ai': {
    url: 'https://help-ai.app',
    details: 'https://7glyphs.com/portfolio/projects/helpai',
    tools: [
      'js',
      'react',
      'html',
      'sass',
      'bem',
      'mui',
      'stripe',
      'vite',
      'pnpm',
    ],
    year: 2024,
    descriptionValues: [
      TECHNOLOGY_TITLE.react,
      'OpenAI',
      TECHNOLOGY_TITLE.mui,
      TECHNOLOGY_TITLE.stripe,
    ],
    images: {
      desktop: [
        [
          publicImg('projects/help-ai-desktop-first.webp'),
          publicImg('projects/help-ai-desktop-first@2x.webp'),
        ],
        [
          publicImg('projects/help-ai-desktop-second.webp'),
          publicImg('projects/help-ai-desktop-second@2x.webp'),
        ],
        [
          publicImg('projects/help-ai-desktop-third.webp'),
          publicImg('projects/help-ai-desktop-third@2x.webp'),
        ],
        [
          publicImg('projects/help-ai-desktop-fourth.webp'),
          publicImg('projects/help-ai-desktop-fourth@2x.webp'),
        ],
        [
          publicImg('projects/help-ai-desktop-fifth.webp'),
          publicImg('projects/help-ai-desktop-fifth@2x.webp'),
        ],
        [
          publicImg('projects/help-ai-desktop-sixth.webp'),
          publicImg('projects/help-ai-desktop-sixth@2x.webp'),
        ],
        [
          publicImg('projects/help-ai-desktop-seventh.webp'),
          publicImg('projects/help-ai-desktop-seventh@2x.webp'),
        ],
        [
          publicImg('projects/help-ai-desktop-eighth.webp'),
          publicImg('projects/help-ai-desktop-eighth@2x.webp'),
        ],
      ],
      mobile: [
        [
          publicImg('projects/help-ai-mobile-first.webp'),
          publicImg('projects/help-ai-mobile-first@2x.webp'),
        ],
        [
          publicImg('projects/help-ai-mobile-second.webp'),
          publicImg('projects/help-ai-mobile-second@2x.webp'),
        ],
        [
          publicImg('projects/help-ai-mobile-third.webp'),
          publicImg('projects/help-ai-mobile-third@2x.webp'),
        ],
        [
          publicImg('projects/help-ai-mobile-fourth.webp'),
          publicImg('projects/help-ai-mobile-fourth@2x.webp'),
        ],
        [
          publicImg('projects/help-ai-mobile-fifth.webp'),
          publicImg('projects/help-ai-mobile-fifth@2x.webp'),
        ],
        [
          publicImg('projects/help-ai-mobile-sixth.webp'),
          publicImg('projects/help-ai-mobile-sixth@2x.webp'),
        ],
        [
          publicImg('projects/help-ai-mobile-seventh.webp'),
          publicImg('projects/help-ai-mobile-seventh@2x.webp'),
        ],
        [
          publicImg('projects/help-ai-mobile-eighth.webp'),
          publicImg('projects/help-ai-mobile-eighth@2x.webp'),
        ],
      ],
    },
  },
  'strongher-cms': {
    tools: [
      'ts',
      'react',
      'tanstack',
      'zustand',
      'html',
      'sass',
      'modules',
      'mui',
      'vite',
      'pnpm',
    ],
    year: 2024,
    descriptionValues: [
      TECHNOLOGY_TITLE.react,
      TECHNOLOGY_TITLE.tanstack,
      TECHNOLOGY_TITLE.zustand,
      TECHNOLOGY_TITLE.mui,
      FEATURE.ffmpeg,
    ],
    images: {
      desktop: [
        [
          publicImg('projects/strongher-cms@2x.jpg'),
          publicImg('projects/strongher-cms-desktop-first@2x.jpg'),
        ],
        [
          publicImg('projects/strongher-cms-desktop-second.jpg'),
          publicImg('projects/strongher-cms-desktop-second@2x.jpg'),
        ],
        [
          publicImg('projects/strongher-cms-desktop-third.jpg'),
          publicImg('projects/strongher-cms-desktop-third@2x.jpg'),
        ],
        [
          publicImg('projects/strongher-cms-desktop-fourth.jpg'),
          publicImg('projects/strongher-cms-desktop-fourth@2x.jpg'),
        ],
        [
          publicImg('projects/strongher-cms-desktop-fifth.jpg'),
          publicImg('projects/strongher-cms-desktop-fifth@2x.jpg'),
        ],
      ],
    },
  },
  pridefit: {
    details: 'https://7glyphs.com/portfolio/projects/pridefit',
    tools: ['js', 'react', 'html', 'sass', 'modules', 'stripe', 'yarn'],
    year: 2023,
    descriptionValues: [FEATURE.pixelPerfect, TECHNOLOGY_TITLE.stripe],
    images: {
      desktop: [
        [
          publicImg('projects/pridefit@2x.jpg'),
          publicImg('projects/pridefit-desktop-first@2x.jpg'),
        ],
        [
          publicImg('projects/pridefit-desktop-second.jpg'),
          publicImg('projects/pridefit-desktop-second@2x.jpg'),
        ],
      ],
      mobile: [
        [
          publicImg('projects/pridefit-mobile-first.jpg'),
          publicImg('projects/pridefit-mobile-first@2x.jpg'),
        ],
        [
          publicImg('projects/pridefit-mobile-second.jpg'),
          publicImg('projects/pridefit-mobile-second@2x.jpg'),
        ],
      ],
    },
  },
  'ally-cms': {
    details: 'https://7glyphs.com/portfolio/projects/allypro',
    tools: [
      'ts',
      'react',
      'tanstack',
      'zustand',
      'html',
      'sass',
      'modules',
      'mui',
      'vite',
      'yarn',
    ],
    year: 2023,
    textValues: [FEATURE.nintendoAmiibo],
    descriptionValues: [
      TECHNOLOGY_TITLE.react,
      TECHNOLOGY_TITLE.tanstack,
      TECHNOLOGY_TITLE.zustand,
      TECHNOLOGY_TITLE.mui,
    ],
    images: {
      desktop: [
        [
          publicImg('projects/ally-cms@2x.jpg'),
          publicImg('projects/ally-cms-desktop-first@2x.jpg'),
        ],
        [
          publicImg('projects/ally-cms-desktop-second.jpg'),
          publicImg('projects/ally-cms-desktop-second@2x.jpg'),
        ],
        [
          publicImg('projects/ally-cms-desktop-third.jpg'),
          publicImg('projects/ally-cms-desktop-third@2x.jpg'),
        ],
        [
          publicImg('projects/ally-cms-desktop-fourth.jpg'),
          publicImg('projects/ally-cms-desktop-fourth@2x.jpg'),
        ],
        [
          publicImg('projects/ally-cms-desktop-fifth.jpg'),
          publicImg('projects/ally-cms-desktop-fifth@2x.jpg'),
        ],
      ],
    },
  },
  'pridefit-cms': {
    details: 'https://7glyphs.com/portfolio/projects/pridefit',
    tools: [
      'ts',
      'react',
      'tanstack',
      'zustand',
      'html',
      'sass',
      'modules',
      'mui',
      'vite',
      'yarn',
    ],
    year: 2023,
    descriptionValues: [
      TECHNOLOGY_TITLE.react,
      TECHNOLOGY_TITLE.tanstack,
      TECHNOLOGY_TITLE.zustand,
      TECHNOLOGY_TITLE.mui,
      FEATURE.ffmpeg,
    ],
    images: {
      desktop: [
        [
          publicImg('projects/pridefit-cms@2x.jpg'),
          publicImg('projects/pridefit-cms-desktop-first@2x.jpg'),
        ],
        [
          publicImg('projects/pridefit-cms-desktop-second.jpg'),
          publicImg('projects/pridefit-cms-desktop-second@2x.jpg'),
        ],
        [
          publicImg('projects/pridefit-cms-desktop-third.jpg'),
          publicImg('projects/pridefit-cms-desktop-third@2x.jpg'),
        ],
        [
          publicImg('projects/pridefit-cms-desktop-fourth.jpg'),
          publicImg('projects/pridefit-cms-desktop-fourth@2x.jpg'),
        ],
        [
          publicImg('projects/pridefit-cms-desktop-fifth.jpg'),
          publicImg('projects/pridefit-cms-desktop-fifth@2x.jpg'),
        ],
      ],
    },
  },
  'vibe-media': {
    url: 'https://vibemedia.app',
    tools: ['js', 'preact', 'html', 'sass', 'bem', 'gsap', 'webpack', 'npm'],
    year: 2021,
    descriptionValues: [TECHNOLOGY_TITLE.preact, FEATURE.pixelPerfect],
    images: {
      desktop: [
        [
          publicImg('projects/vibe-media@2x.jpg'),
          publicImg('projects/vibe-media-desktop-first@2x.jpg'),
        ],
        [
          publicImg('projects/vibe-media-desktop-second.jpg'),
          publicImg('projects/vibe-media-desktop-second@2x.jpg'),
        ],
        [
          publicImg('projects/vibe-media-desktop-third.jpg'),
          publicImg('projects/vibe-media-desktop-third@2x.jpg'),
        ],
        [
          publicImg('projects/vibe-media-desktop-fourth.jpg'),
          publicImg('projects/vibe-media-desktop-fourth@2x.jpg'),
        ],
        [
          publicImg('projects/vibe-media-desktop-fifth.jpg'),
          publicImg('projects/vibe-media-desktop-fifth@2x.jpg'),
        ],
      ],
      mobile: [
        [
          publicImg('projects/vibe-media-mobile-first.jpg'),
          publicImg('projects/vibe-media-mobile-first@2x.jpg'),
        ],
        [
          publicImg('projects/vibe-media-mobile-second.jpg'),
          publicImg('projects/vibe-media-mobile-second@2x.jpg'),
        ],
        [
          publicImg('projects/vibe-media-mobile-third.jpg'),
          publicImg('projects/vibe-media-mobile-third@2x.jpg'),
        ],
        [
          publicImg('projects/vibe-media-mobile-fourth.jpg'),
          publicImg('projects/vibe-media-mobile-fourth@2x.jpg'),
        ],
        [
          publicImg('projects/vibe-media-mobile-fifth.jpg'),
          publicImg('projects/vibe-media-mobile-fifth@2x.jpg'),
        ],
      ],
    },
  },
  madfit: {
    details: 'https://7glyphs.com/portfolio/projects/madfit',
    tools: [
      'js',
      'preact',
      'html',
      'sass',
      'bem',
      'gsap',
      'stripe',
      'webpack',
      'yarn',
    ],
    year: 2021,
    descriptionValues: [FEATURE.pixelPerfect, TECHNOLOGY_TITLE.stripe],
    images: {
      desktop: [
        [
          publicImg('projects/madfit@2x.jpg'),
          publicImg('projects/madfit-desktop-first@2x.jpg'),
        ],
        [
          publicImg('projects/madfit-desktop-second.jpg'),
          publicImg('projects/madfit-desktop-second@2x.jpg'),
        ],
        [
          publicImg('projects/madfit-desktop-third.jpg'),
          publicImg('projects/madfit-desktop-third@2x.jpg'),
        ],
        [
          publicImg('projects/madfit-desktop-fourth.jpg'),
          publicImg('projects/madfit-desktop-fourth@2x.jpg'),
        ],
        [
          publicImg('projects/madfit-desktop-fifth.jpg'),
          publicImg('projects/madfit-desktop-fifth@2x.jpg'),
        ],
      ],
      mobile: [
        [
          publicImg('projects/madfit-mobile-first.jpg'),
          publicImg('projects/madfit-mobile-first@2x.jpg'),
        ],
        [
          publicImg('projects/madfit-mobile-second.jpg'),
          publicImg('projects/madfit-mobile-second@2x.jpg'),
        ],
        [
          publicImg('projects/madfit-mobile-third.jpg'),
          publicImg('projects/madfit-mobile-third@2x.jpg'),
        ],
        [
          publicImg('projects/madfit-mobile-fourth.jpg'),
          publicImg('projects/madfit-mobile-fourth@2x.jpg'),
        ],
        [
          publicImg('projects/madfit-mobile-fifth.jpg'),
          publicImg('projects/madfit-mobile-fifth@2x.jpg'),
        ],
      ],
    },
  },
  'madfit-cms': {
    details: 'https://7glyphs.com/portfolio/projects/madfit',
    tools: [
      'ts',
      'react',
      'redux',
      'html',
      'sass',
      'modules',
      'mui',
      'webpack',
      'yarn',
    ],
    year: 2021,
    descriptionValues: [
      TECHNOLOGY_TITLE.react,
      FEATURE.reduxToolkit,
      TECHNOLOGY_TITLE.mui,
      FEATURE.ffmpeg,
    ],
    images: {
      desktop: [
        [
          publicImg('projects/madfit-cms@2x.jpg'),
          publicImg('projects/madfit-cms-desktop-first@2x.jpg'),
        ],
        [
          publicImg('projects/madfit-cms-desktop-second.jpg'),
          publicImg('projects/madfit-cms-desktop-second@2x.jpg'),
        ],
        [
          publicImg('projects/madfit-cms-desktop-third.jpg'),
          publicImg('projects/madfit-cms-desktop-third@2x.jpg'),
        ],
        [
          publicImg('projects/madfit-cms-desktop-fourth.jpg'),
          publicImg('projects/madfit-cms-desktop-fourth@2x.jpg'),
        ],
        [
          publicImg('projects/madfit-cms-desktop-fifth.jpg'),
          publicImg('projects/madfit-cms-desktop-fifth@2x.jpg'),
        ],
      ],
    },
  },
  tradease: {
    tools: [
      'ts',
      'react',
      'redux',
      'html',
      'sass',
      'modules',
      'webpack',
      'yarn',
    ],
    year: 2021,
    descriptionValues: [
      TECHNOLOGY_TITLE.ts,
      TECHNOLOGY_TITLE.react,
      FEATURE.reduxToolkit,
      FEATURE.pixelPerfect,
    ],
    images: {
      desktop: [
        [
          publicImg('projects/tradease@2x.jpg'),
          publicImg('projects/tradease-desktop-first@2x.jpg'),
        ],
        [
          publicImg('projects/tradease-desktop-second.jpg'),
          publicImg('projects/tradease-desktop-second@2x.jpg'),
        ],
        [
          publicImg('projects/tradease-desktop-third.jpg'),
          publicImg('projects/tradease-desktop-third@2x.jpg'),
        ],
        [
          publicImg('projects/tradease-desktop-fourth.jpg'),
          publicImg('projects/tradease-desktop-fourth@2x.jpg'),
        ],
      ],
      mobile: [
        [
          publicImg('projects/tradease-mobile-first.jpg'),
          publicImg('projects/tradease-mobile-first@2x.jpg'),
        ],
        [
          publicImg('projects/tradease-mobile-second.jpg'),
          publicImg('projects/tradease-mobile-second@2x.jpg'),
        ],
        [
          publicImg('projects/tradease-mobile-third.jpg'),
          publicImg('projects/tradease-mobile-third@2x.jpg'),
        ],
        [
          publicImg('projects/tradease-mobile-fourth.jpg'),
          publicImg('projects/tradease-mobile-fourth@2x.jpg'),
        ],
      ],
    },
  },
  't1-online': {
    tools: ['ts', 'reactnative', 'expo', 'redux', 'yarn'],
    year: 2021,
    descriptionValues: [
      TECHNOLOGY_TITLE.ts,
      TECHNOLOGY_TITLE.reactnative,
      TECHNOLOGY_TITLE.expo,
      FEATURE.reduxToolkit,
      FEATURE.appStore,
      FEATURE.googlePlay,
    ],
    images: {
      mobile: [
        [
          publicImg('projects/t1-online-first.jpg'),
          publicImg('projects/t1-online-first@2x.jpg'),
        ],
        [
          publicImg('projects/t1-online-second.jpg'),
          publicImg('projects/t1-online-second@2x.jpg'),
        ],
        [
          publicImg('projects/t1-online-third.jpg'),
          publicImg('projects/t1-online-third@2x.jpg'),
        ],
        [
          publicImg('projects/t1-online-fourth.jpg'),
          publicImg('projects/t1-online-fourth@2x.jpg'),
        ],
        [
          publicImg('projects/t1-online-fifth.jpg'),
          publicImg('projects/t1-online-fifth@2x.jpg'),
        ],
      ],
    },
  },
  'road-ninja-landing': {
    url: 'https://roadninja.co.nz',
    details: 'https://7glyphs.com/portfolio/projects/roadninja',
    tools: ['js', 'preact', 'html', 'sass', 'bem', 'gsap', 'webpack', 'yarn'],
    year: 2021,
    descriptionValues: [TECHNOLOGY_TITLE.preact, FEATURE.pixelPerfect],
    images: {
      desktop: [
        [
          publicImg('projects/road-ninja-landing@2x.jpg'),
          publicImg('projects/road-ninja-landing-desktop-first@2x.jpg'),
        ],
        [
          publicImg('projects/road-ninja-landing-desktop-second.jpg'),
          publicImg('projects/road-ninja-landing-desktop-second@2x.jpg'),
        ],
        [
          publicImg('projects/road-ninja-landing-desktop-third.jpg'),
          publicImg('projects/road-ninja-landing-desktop-third@2x.jpg'),
        ],
        [
          publicImg('projects/road-ninja-landing-desktop-fourth.jpg'),
          publicImg('projects/road-ninja-landing-desktop-fourth@2x.jpg'),
        ],
        [
          publicImg('projects/road-ninja-landing-desktop-fifth.jpg'),
          publicImg('projects/road-ninja-landing-desktop-fifth@2x.jpg'),
        ],
        [
          publicImg('projects/road-ninja-landing-desktop-sixth.jpg'),
          publicImg('projects/road-ninja-landing-desktop-sixth@2x.jpg'),
        ],
      ],
      mobile: [
        [
          publicImg('projects/road-ninja-landing-mobile-first.jpg'),
          publicImg('projects/road-ninja-landing-mobile-first@2x.jpg'),
        ],
        [
          publicImg('projects/road-ninja-landing-mobile-second.jpg'),
          publicImg('projects/road-ninja-landing-mobile-second@2x.jpg'),
        ],
        [
          publicImg('projects/road-ninja-landing-mobile-third.jpg'),
          publicImg('projects/road-ninja-landing-mobile-third@2x.jpg'),
        ],
        [
          publicImg('projects/road-ninja-landing-mobile-fourth.jpg'),
          publicImg('projects/road-ninja-landing-mobile-fourth@2x.jpg'),
        ],
        [
          publicImg('projects/road-ninja-landing-mobile-fifth.jpg'),
          publicImg('projects/road-ninja-landing-mobile-fifth@2x.jpg'),
        ],
        [
          publicImg('projects/road-ninja-landing-mobile-sixth.jpg'),
          publicImg('projects/road-ninja-landing-mobile-sixth@2x.jpg'),
        ],
      ],
    },
  },
  'road-ninja': {
    details: 'https://7glyphs.com/portfolio/projects/roadninja',
    tools: [
      'ts',
      'react',
      'redux',
      'html',
      'sass',
      'modules',
      'mui',
      'stripe',
      'webpack',
      'yarn',
    ],
    year: 2021,
    descriptionValues: [
      TECHNOLOGY_TITLE.ts,
      TECHNOLOGY_TITLE.react,
      FEATURE.reduxToolkit,
      FEATURE.socket,
      FEATURE.pixelPerfect,
      TECHNOLOGY_TITLE.mui,
      TECHNOLOGY_TITLE.stripe,
    ],
    images: {
      desktop: [
        [
          publicImg('projects/road-ninja@2x.jpg'),
          publicImg('projects/road-ninja-desktop-first@2x.jpg'),
        ],
        [
          publicImg('projects/road-ninja-desktop-second.jpg'),
          publicImg('projects/road-ninja-desktop-second@2x.jpg'),
        ],
        [
          publicImg('projects/road-ninja-desktop-third.jpg'),
          publicImg('projects/road-ninja-desktop-third@2x.jpg'),
        ],
        [
          publicImg('projects/road-ninja-desktop-fourth.jpg'),
          publicImg('projects/road-ninja-desktop-fourth@2x.jpg'),
        ],
      ],
    },
  },
  celebration: {
    tools: ['js', 'preact', 'html', 'styled', 'mui', 'webpack', 'npm'],
    year: 2020,
    descriptionValues: [
      TECHNOLOGY_TITLE.preact,
      TECHNOLOGY_TITLE.mui,
      FEATURE.pwa,
    ],
    images: {
      desktop: [
        [
          publicImg('projects/celebration@2x.jpg'),
          publicImg('projects/celebration-desktop-first@2x.jpg'),
        ],
        [
          publicImg('projects/celebration-desktop-second.jpg'),
          publicImg('projects/celebration-desktop-second@2x.jpg'),
        ],
        [
          publicImg('projects/celebration-desktop-third.jpg'),
          publicImg('projects/celebration-desktop-third@2x.jpg'),
        ],
      ],
      mobile: [
        [
          publicImg('projects/celebration-mobile-first.jpg'),
          publicImg('projects/celebration-mobile-first@2x.jpg'),
        ],
        [
          publicImg('projects/celebration-mobile-second.jpg'),
          publicImg('projects/celebration-mobile-second@2x.jpg'),
        ],
        [
          publicImg('projects/celebration-mobile-third.jpg'),
          publicImg('projects/celebration-mobile-third@2x.jpg'),
        ],
      ],
    },
  },
  ally: {
    details: 'https://7glyphs.com/portfolio/projects/ally',
    tools: ['js', 'preact', 'html', 'sass', 'bem', 'webpack', 'yarn'],
    year: 2020,
    textValues: [FEATURE.nintendoAmiibo],
    descriptionValues: [FEATURE.pixelPerfect],
    images: {
      desktop: [
        [
          publicImg('projects/ally@2x.jpg'),
          publicImg('projects/ally-desktop-first@2x.jpg'),
        ],
        [
          publicImg('projects/ally-desktop-second.jpg'),
          publicImg('projects/ally-desktop-second@2x.jpg'),
        ],
        [
          publicImg('projects/ally-desktop-third.jpg'),
          publicImg('projects/ally-desktop-third@2x.jpg'),
        ],
      ],
      mobile: [
        [
          publicImg('projects/ally-mobile-first.jpg'),
          publicImg('projects/ally-mobile-first@2x.jpg'),
        ],
        [
          publicImg('projects/ally-mobile-second.jpg'),
          publicImg('projects/ally-mobile-second@2x.jpg'),
        ],
        [
          publicImg('projects/ally-mobile-third.jpg'),
          publicImg('projects/ally-mobile-third@2x.jpg'),
        ],
      ],
    },
  },
  'present-me-landing': {
    url: 'https://business.present.me',
    details: 'https://7glyphs.com/portfolio/projects/presentme',
    tools: ['js', 'preact', 'html', 'sass', 'bem', 'webpack', 'yarn'],
    year: 2020,
    descriptionValues: [TECHNOLOGY_TITLE.preact, FEATURE.pixelPerfect],
    images: {
      desktop: [
        [
          publicImg('projects/present-me-landing@2x.jpg'),
          publicImg('projects/present-me-landing-desktop-first@2x.jpg'),
        ],
        [
          publicImg('projects/present-me-landing-desktop-second.jpg'),
          publicImg('projects/present-me-landing-desktop-second@2x.jpg'),
        ],
        [
          publicImg('projects/present-me-landing-desktop-third.jpg'),
          publicImg('projects/present-me-landing-desktop-third@2x.jpg'),
        ],
        [
          publicImg('projects/present-me-landing-desktop-fourth.jpg'),
          publicImg('projects/present-me-landing-desktop-fourth@2x.jpg'),
        ],
      ],
      mobile: [
        [
          publicImg('projects/present-me-landing-mobile-first.jpg'),
          publicImg('projects/present-me-landing-mobile-first@2x.jpg'),
        ],
        [
          publicImg('projects/present-me-landing-mobile-second.jpg'),
          publicImg('projects/present-me-landing-mobile-second@2x.jpg'),
        ],
        [
          publicImg('projects/present-me-landing-mobile-third.jpg'),
          publicImg('projects/present-me-landing-mobile-third@2x.jpg'),
        ],
        [
          publicImg('projects/present-me-landing-mobile-fourth.jpg'),
          publicImg('projects/present-me-landing-mobile-fourth@2x.jpg'),
        ],
      ],
    },
  },
  'present-me-portal': {
    details: 'https://7glyphs.com/portfolio/projects/presentme',
    tools: [
      'js',
      'react',
      'redux',
      'html',
      'sass',
      'modules',
      'mui',
      'webpack',
      'yarn',
    ],
    year: 2020,
    descriptionValues: [
      TECHNOLOGY_TITLE.react,
      FEATURE.reduxToolkit,
      TECHNOLOGY_TITLE.mui,
    ],
    images: {
      desktop: [
        [
          publicImg('projects/present-me-portal@2x.jpg'),
          publicImg('projects/present-me-portal-desktop-first@2x.jpg'),
        ],
        [
          publicImg('projects/present-me-portal-desktop-second.jpg'),
          publicImg('projects/present-me-portal-desktop-second@2x.jpg'),
        ],
        [
          publicImg('projects/present-me-portal-desktop-third.jpg'),
          publicImg('projects/present-me-portal-desktop-third@2x.jpg'),
        ],
      ],
    },
  },
  'present-me': {
    details: 'https://7glyphs.com/portfolio/projects/presentme',
    tools: [
      'js',
      'react',
      'redux',
      'html',
      'sass',
      'bem',
      'mui',
      'webpack',
      'yarn',
    ],
    year: 2020,
    descriptionValues: [
      TECHNOLOGY_TITLE.react,
      FEATURE.reduxToolkit,
      FEATURE.pixelPerfect,
      TECHNOLOGY_TITLE.mui,
    ],
    images: {
      desktop: [
        [
          publicImg('projects/present-me@2x.jpg'),
          publicImg('projects/present-me-desktop-first@2x.jpg'),
        ],
        [
          publicImg('projects/present-me-desktop-second.jpg'),
          publicImg('projects/present-me-desktop-second@2x.jpg'),
        ],
        [
          publicImg('projects/present-me-desktop-third.jpg'),
          publicImg('projects/present-me-desktop-third@2x.jpg'),
        ],
        [
          publicImg('projects/present-me-desktop-fourth.jpg'),
          publicImg('projects/present-me-desktop-fourth@2x.jpg'),
        ],
        [
          publicImg('projects/present-me-desktop-fifth.jpg'),
          publicImg('projects/present-me-desktop-fifth@2x.jpg'),
        ],
      ],
      mobile: [
        [
          publicImg('projects/present-me-mobile-first.jpg'),
          publicImg('projects/present-me-mobile-first@2x.jpg'),
        ],
        [
          publicImg('projects/present-me-mobile-second.jpg'),
          publicImg('projects/present-me-mobile-second@2x.jpg'),
        ],
        [
          publicImg('projects/present-me-mobile-third.jpg'),
          publicImg('projects/present-me-mobile-third@2x.jpg'),
        ],
        [
          publicImg('projects/present-me-mobile-fourth.jpg'),
          publicImg('projects/present-me-mobile-fourth@2x.jpg'),
        ],
        [
          publicImg('projects/present-me-mobile-fifth.jpg'),
          publicImg('projects/present-me-mobile-fifth@2x.jpg'),
        ],
      ],
    },
  },
  dropdrone: {
    tools: ['js', 'pug', 'html', 'sass', 'bem', 'gulp', 'webpack', 'yarn'],
    year: 2020,
    descriptionValues: [
      TECHNOLOGY_TITLE.pug,
      TECHNOLOGY_TITLE.gulp,
      TECHNOLOGY_TITLE.webpack,
      FEATURE.pixelPerfect,
    ],
    images: {
      desktop: [
        [
          publicImg('projects/dropdrone@2x.jpg'),
          publicImg('projects/dropdrone-desktop-first@2x.jpg'),
        ],

        [
          publicImg('projects/dropdrone-desktop-second.jpg'),
          publicImg('projects/dropdrone-desktop-second@2x.jpg'),
        ],
        [
          publicImg('projects/dropdrone-desktop-third.jpg'),
          publicImg('projects/dropdrone-desktop-third@2x.jpg'),
        ],
        [
          publicImg('projects/dropdrone-desktop-fourth.jpg'),
          publicImg('projects/dropdrone-desktop-fourth@2x.jpg'),
        ],
      ],
      mobile: [
        [
          publicImg('projects/dropdrone-mobile-first.jpg'),
          publicImg('projects/dropdrone-mobile-first@2x.jpg'),
        ],
        [
          publicImg('projects/dropdrone-mobile-second.jpg'),
          publicImg('projects/dropdrone-mobile-second@2x.jpg'),
        ],
        [
          publicImg('projects/dropdrone-mobile-third.jpg'),
          publicImg('projects/dropdrone-mobile-third@2x.jpg'),
        ],
        [
          publicImg('projects/dropdrone-mobile-fourth.jpg'),
          publicImg('projects/dropdrone-mobile-fourth@2x.jpg'),
        ],
      ],
    },
  },
  'just-hatched': {
    url: 'https://justhatched.app',
    details: 'https://7glyphs.com/portfolio/projects/justhatched',
    tools: ['js', 'preact', 'html', 'sass', 'bem', 'webpack', 'yarn'],
    year: 2020,
    descriptionValues: [TECHNOLOGY_TITLE.preact, FEATURE.pixelPerfect],
    images: {
      desktop: [
        [
          publicImg('projects/just-hatched@2x.jpg'),
          publicImg('projects/just-hatched-desktop-first@2x.jpg'),
        ],
        [
          publicImg('projects/just-hatched-desktop-second.jpg'),
          publicImg('projects/just-hatched-desktop-second@2x.jpg'),
        ],
        [
          publicImg('projects/just-hatched-desktop-third.jpg'),
          publicImg('projects/just-hatched-desktop-third@2x.jpg'),
        ],
        [
          publicImg('projects/just-hatched-desktop-fourth.jpg'),
          publicImg('projects/just-hatched-desktop-fourth@2x.jpg'),
        ],
      ],
      mobile: [
        [
          publicImg('projects/just-hatched-mobile-first.jpg'),
          publicImg('projects/just-hatched-mobile-first@2x.jpg'),
        ],
        [
          publicImg('projects/just-hatched-mobile-second.jpg'),
          publicImg('projects/just-hatched-mobile-second@2x.jpg'),
        ],
        [
          publicImg('projects/just-hatched-mobile-third.jpg'),
          publicImg('projects/just-hatched-mobile-third@2x.jpg'),
        ],
        [
          publicImg('projects/just-hatched-mobile-fourth.jpg'),
          publicImg('projects/just-hatched-mobile-fourth@2x.jpg'),
        ],
      ],
    },
  },
  uls: {
    tools: [
      'js',
      'react',
      'html',
      'styled',
      'mui',
      'webpack',
      'npm',
      'keycloak',
    ],
    year: 2020,
    descriptionValues: [
      TECHNOLOGY_TITLE.react,
      TECHNOLOGY_TITLE.mui,
      TECHNOLOGY_TITLE.keycloak,
    ],
    images: {
      desktop: [
        [
          publicImg('projects/uls@2x.jpg'),
          publicImg('projects/uls-desktop-first@2x.jpg'),
        ],
        [
          publicImg('projects/uls-desktop-second.jpg'),
          publicImg('projects/uls-desktop-second@2x.jpg'),
        ],
        [
          publicImg('projects/uls-desktop-third.jpg'),
          publicImg('projects/uls-desktop-third@2x.jpg'),
        ],
      ],
      mobile: [
        [
          publicImg('projects/uls-mobile-first.jpg'),
          publicImg('projects/uls-mobile-first@2x.jpg'),
        ],
        [
          publicImg('projects/uls-mobile-second.jpg'),
          publicImg('projects/uls-mobile-second@2x.jpg'),
        ],
        [
          publicImg('projects/uls-mobile-third.jpg'),
          publicImg('projects/uls-mobile-third@2x.jpg'),
        ],
      ],
    },
  },
  'proximal-coffee': {
    tools: ['js', 'pug', 'html', 'sass', 'bem', 'gulp', 'webpack', 'yarn'],
    year: 2019,
    descriptionValues: [
      TECHNOLOGY_TITLE.pug,
      TECHNOLOGY_TITLE.gulp,
      TECHNOLOGY_TITLE.webpack,
      FEATURE.pixelPerfect,
    ],
    images: {
      desktop: [
        [
          publicImg('projects/proximal-coffee@2x.jpg'),
          publicImg('projects/proximal-coffee-desktop-first@2x.jpg'),
        ],

        [
          publicImg('projects/proximal-coffee-desktop-second.jpg'),
          publicImg('projects/proximal-coffee-desktop-second@2x.jpg'),
        ],
        [
          publicImg('projects/proximal-coffee-desktop-third.jpg'),
          publicImg('projects/proximal-coffee-desktop-third@2x.jpg'),
        ],
      ],
      mobile: [
        [
          publicImg('projects/proximal-coffee-mobile-first.jpg'),
          publicImg('projects/proximal-coffee-mobile-first@2x.jpg'),
        ],
        [
          publicImg('projects/proximal-coffee-mobile-second.jpg'),
          publicImg('projects/proximal-coffee-mobile-second@2x.jpg'),
        ],
        [
          publicImg('projects/proximal-coffee-mobile-third.jpg'),
          publicImg('projects/proximal-coffee-mobile-third@2x.jpg'),
        ],
      ],
    },
  },
  embp: {
    tools: [
      'ts',
      'react',
      'redux',
      'html',
      'styled',
      'mui',
      'webpack',
      'yarn',
      'jest',
    ],
    year: 2019,
    descriptionValues: [
      TECHNOLOGY_TITLE.ts,
      TECHNOLOGY_TITLE.react,
      FEATURE.reduxToolkit,
      TECHNOLOGY_TITLE.mui,
    ],
    images: {
      desktop: [
        [
          publicImg('projects/embp@2x.jpg'),
          publicImg('projects/embp-desktop-first@2x.jpg'),
        ],
        [
          publicImg('projects/embp-desktop-second.jpg'),
          publicImg('projects/embp-desktop-second@2x.jpg'),
        ],
        [
          publicImg('projects/embp-desktop-third.jpg'),
          publicImg('projects/embp-desktop-third@2x.jpg'),
        ],
        [
          publicImg('projects/embp-desktop-fourth.jpg'),
          publicImg('projects/embp-desktop-fourth@2x.jpg'),
        ],
        [
          publicImg('projects/embp-desktop-fifth.jpg'),
          publicImg('projects/embp-desktop-fifth@2x.jpg'),
        ],
      ],
    },
  },
  '7glyphs-lite': {
    tools: ['js', 'react', 'html', 'sass', 'bem', 'webpack', 'yarn'],
    year: 2019,
    descriptionValues: [FEATURE.pixelPerfect],
    images: {
      desktop: [
        [
          publicImg('projects/7glyphs-lite@2x.jpg'),
          publicImg('projects/7glyphs-lite-desktop-first@2x.jpg'),
        ],
        [
          publicImg('projects/7glyphs-lite-desktop-second.jpg'),
          publicImg('projects/7glyphs-lite-desktop-second@2x.jpg'),
        ],
        [
          publicImg('projects/7glyphs-lite-desktop-third.jpg'),
          publicImg('projects/7glyphs-lite-desktop-third@2x.jpg'),
        ],
        [
          publicImg('projects/7glyphs-lite-desktop-fourth.jpg'),
          publicImg('projects/7glyphs-lite-desktop-fourth@2x.jpg'),
        ],
      ],
      mobile: [
        [
          publicImg('projects/7glyphs-lite-mobile-first.jpg'),
          publicImg('projects/7glyphs-lite-mobile-first@2x.jpg'),
        ],
        [
          publicImg('projects/7glyphs-lite-mobile-second.jpg'),
          publicImg('projects/7glyphs-lite-mobile-second@2x.jpg'),
        ],
        [
          publicImg('projects/7glyphs-lite-mobile-third.jpg'),
          publicImg('projects/7glyphs-lite-mobile-third@2x.jpg'),
        ],
        [
          publicImg('projects/7glyphs-lite-mobile-fourth.jpg'),
          publicImg('projects/7glyphs-lite-mobile-fourth@2x.jpg'),
        ],
      ],
    },
  },
  'melissa-chalmers': {
    url: 'https://melissachalmers.app',
    details: 'https://7glyphs.com/portfolio/projects/melissachalmers',
    tools: ['js', 'react', 'html', 'sass', 'bem', 'webpack', 'yarn'],
    year: 2019,
    descriptionValues: [FEATURE.pixelPerfect],
    images: {
      desktop: [
        [
          publicImg('projects/melissa-chalmers@2x.jpg'),
          publicImg('projects/melissa-chalmers-desktop-first@2x.jpg'),
        ],
        [
          publicImg('projects/melissa-chalmers-desktop-second.jpg'),
          publicImg('projects/melissa-chalmers-desktop-second@2x.jpg'),
        ],
        [
          publicImg('projects/melissa-chalmers-desktop-third.jpg'),
          publicImg('projects/melissa-chalmers-desktop-third@2x.jpg'),
        ],
      ],
      mobile: [
        [
          publicImg('projects/melissa-chalmers-mobile-first.jpg'),
          publicImg('projects/melissa-chalmers-mobile-first@2x.jpg'),
        ],
        [
          publicImg('projects/melissa-chalmers-mobile-second.jpg'),
          publicImg('projects/melissa-chalmers-mobile-second@2x.jpg'),
        ],
        [
          publicImg('projects/melissa-chalmers-mobile-third.jpg'),
          publicImg('projects/melissa-chalmers-mobile-third@2x.jpg'),
        ],
      ],
    },
  },
  foodprint: {
    stores: [
      'https://apps.apple.com/nz/app/foodprint/id1462596522',
      'https://play.google.com/store/apps/details?id=com.foodprint',
    ],
    tools: ['js', 'reactnative', 'redux', 'npm'],
    year: 2019,
    descriptionValues: ['React Native'],
    images: {
      mobile: [
        [
          publicImg('projects/foodprint-first.jpg'),
          publicImg('projects/foodprint-first@2x.jpg'),
        ],
        [
          publicImg('projects/foodprint-second.jpg'),
          publicImg('projects/foodprint-second@2x.jpg'),
        ],
        [
          publicImg('projects/foodprint-third.jpg'),
          publicImg('projects/foodprint-third@2x.jpg'),
        ],
        [
          publicImg('projects/foodprint-fourth.jpg'),
          publicImg('projects/foodprint-fourth@2x.jpg'),
        ],
        [
          publicImg('projects/foodprint-fifth.jpg'),
          publicImg('projects/foodprint-fifth@2x.jpg'),
        ],
      ],
    },
  },
  'foodprint-portal': {
    details: 'https://7glyphs.com/portfolio/projects/foodprint',
    tools: [
      'js',
      'react',
      'redux',
      'html',
      'sass',
      'modules',
      'mui',
      'webpack',
      'vite',
      'yarn',
    ],
    year: 2019,
    descriptionValues: [
      TECHNOLOGY_TITLE.react,
      TECHNOLOGY_TITLE.redux,
      FEATURE.reduxThunk,
      TECHNOLOGY_TITLE.mui,
      TECHNOLOGY_TITLE.webpack,
      TECHNOLOGY_TITLE.vite,
    ],
    images: {
      desktop: [
        [
          publicImg('projects/foodprint-portal@2x.jpg'),
          publicImg('projects/foodprint-portal-desktop-first@2x.jpg'),
        ],
        [
          publicImg('projects/foodprint-portal-desktop-second.jpg'),
          publicImg('projects/foodprint-portal-desktop-second@2x.jpg'),
        ],
        [
          publicImg('projects/foodprint-portal-desktop-third.jpg'),
          publicImg('projects/foodprint-portal-desktop-third@2x.jpg'),
        ],
        [
          publicImg('projects/foodprint-portal-desktop-fourth.jpg'),
          publicImg('projects/foodprint-portal-desktop-fourth@2x.jpg'),
        ],
        [
          publicImg('projects/foodprint-portal-desktop-fifth.jpg'),
          publicImg('projects/foodprint-portal-desktop-fifth@2x.jpg'),
        ],
      ],
    },
  },
  'foodprint-landing': {
    url: 'https://foodprint.app',
    details: 'https://7glyphs.com/portfolio/projects/foodprint',
    tools: ['js', 'react', 'html', 'sass', 'bem', 'webpack', 'yarn'],
    year: 2019,
    descriptionValues: [FEATURE.pixelPerfect],
    images: {
      desktop: [
        [
          publicImg('projects/foodprint-landing@2x.jpg'),
          publicImg('projects/foodprint-landing-desktop-first@2x.jpg'),
        ],
        [
          publicImg('projects/foodprint-landing-desktop-second.jpg'),
          publicImg('projects/foodprint-landing-desktop-second@2x.jpg'),
        ],
        [
          publicImg('projects/foodprint-landing-desktop-third.jpg'),
          publicImg('projects/foodprint-landing-desktop-third@2x.jpg'),
        ],
        [
          publicImg('projects/foodprint-landing-desktop-fourth.jpg'),
          publicImg('projects/foodprint-landing-desktop-fourth@2x.jpg'),
        ],
      ],
      mobile: [
        [
          publicImg('projects/foodprint-landing-mobile-first.jpg'),
          publicImg('projects/foodprint-landing-mobile-first@2x.jpg'),
        ],
        [
          publicImg('projects/foodprint-landing-mobile-second.jpg'),
          publicImg('projects/foodprint-landing-mobile-second@2x.jpg'),
        ],
        [
          publicImg('projects/foodprint-landing-mobile-third.jpg'),
          publicImg('projects/foodprint-landing-mobile-third@2x.jpg'),
        ],
        [
          publicImg('projects/foodprint-landing-mobile-fourth.jpg'),
          publicImg('projects/foodprint-landing-mobile-fourth@2x.jpg'),
        ],
      ],
    },
  },
  sds: {
    tools: [
      'js',
      'react',
      'redux',
      'html',
      'styled',
      'mui',
      'webpack',
      'yarn',
      'keycloak',
    ],
    year: 2019,
    descriptionValues: [
      TECHNOLOGY_TITLE.react,
      TECHNOLOGY_TITLE.redux,
      TECHNOLOGY_TITLE.mui,
      TECHNOLOGY_TITLE.keycloak,
      FEATURE.reduxThunk,
      'Reselect',
    ],
    images: {
      desktop: [
        [
          publicImg('projects/sds@2x.jpg'),
          publicImg('projects/sds-desktop-first@2x.jpg'),
        ],
        [
          publicImg('projects/sds-desktop-second.jpg'),
          publicImg('projects/sds-desktop-second@2x.jpg'),
        ],
        [
          publicImg('projects/sds-desktop-third.jpg'),
          publicImg('projects/sds-desktop-third@2x.jpg'),
        ],
        [
          publicImg('projects/sds-desktop-fourth.jpg'),
          publicImg('projects/sds-desktop-fourth@2x.jpg'),
        ],
      ],
    },
  },
  strongher: {
    url: 'https://strongherapp.com',
    details: 'https://7glyphs.com/portfolio/projects/strongher',
    tools: ['js', 'react', 'html', 'sass', 'bem', 'stripe', 'webpack', 'yarn'],
    year: 2019,
    descriptionValues: [TECHNOLOGY_TITLE.stripe, FEATURE.pixelPerfect],
    images: {
      desktop: [
        [
          publicImg('projects/strongher@2x.jpg'),
          publicImg('projects/strongher-desktop-first@2x.jpg'),
        ],
        [
          publicImg('projects/strongher-desktop-second.jpg'),
          publicImg('projects/strongher-desktop-second@2x.jpg'),
        ],
        [
          publicImg('projects/strongher-desktop-third.jpg'),
          publicImg('projects/strongher-desktop-third@2x.jpg'),
        ],
        [
          publicImg('projects/strongher-desktop-fourth.jpg'),
          publicImg('projects/strongher-desktop-fourth@2x.jpg'),
        ],
        [
          publicImg('projects/strongher-desktop-fifth.jpg'),
          publicImg('projects/strongher-desktop-fifth@2x.jpg'),
        ],
      ],
      mobile: [
        [
          publicImg('projects/strongher-mobile-first.jpg'),
          publicImg('projects/strongher-mobile-first@2x.jpg'),
        ],
        [
          publicImg('projects/strongher-mobile-second.jpg'),
          publicImg('projects/strongher-mobile-second@2x.jpg'),
        ],
        [
          publicImg('projects/strongher-mobile-third.jpg'),
          publicImg('projects/strongher-mobile-third@2x.jpg'),
        ],
        [
          publicImg('projects/strongher-mobile-fourth.jpg'),
          publicImg('projects/strongher-mobile-fourth@2x.jpg'),
        ],
        [
          publicImg('projects/strongher-mobile-fifth.jpg'),
          publicImg('projects/strongher-mobile-fifth@2x.jpg'),
        ],
      ],
    },
  },
  '7glyphs-2': {
    url: COMPANY.sevenGlyphs.href,
    tools: ['js', 'react', 'redux', 'html', 'sass', 'bem', 'webpack', 'yarn'],
    year: 2018,
    images: {
      desktop: [
        [
          publicImg('projects/7glyphs-2@2x.jpg'),
          publicImg('projects/7glyphs-2-desktop-first@2x.jpg'),
        ],
        [
          publicImg('projects/7glyphs-2-desktop-second.jpg'),
          publicImg('projects/7glyphs-2-desktop-second@2x.jpg'),
        ],
        [
          publicImg('projects/7glyphs-2-desktop-third.jpg'),
          publicImg('projects/7glyphs-2-desktop-third@2x.jpg'),
        ],
        [
          publicImg('projects/7glyphs-2-desktop-fourth.jpg'),
          publicImg('projects/7glyphs-2-desktop-fourth@2x.jpg'),
        ],
        [
          publicImg('projects/7glyphs-2-desktop-fifth.jpg'),
          publicImg('projects/7glyphs-2-desktop-fifth@2x.jpg'),
        ],
      ],
      mobile: [
        [
          publicImg('projects/7glyphs-2-mobile-first.jpg'),
          publicImg('projects/7glyphs-2-mobile-first@2x.jpg'),
        ],
        [
          publicImg('projects/7glyphs-2-mobile-second.jpg'),
          publicImg('projects/7glyphs-2-mobile-second@2x.jpg'),
        ],
        [
          publicImg('projects/7glyphs-2-mobile-third.jpg'),
          publicImg('projects/7glyphs-2-mobile-third@2x.jpg'),
        ],
        [
          publicImg('projects/7glyphs-2-mobile-fourth.jpg'),
          publicImg('projects/7glyphs-2-mobile-fourth@2x.jpg'),
        ],
        [
          publicImg('projects/7glyphs-2-mobile-fifth.jpg'),
          publicImg('projects/7glyphs-2-mobile-fifth@2x.jpg'),
        ],
      ],
    },
  },
  'rogue-travel': {
    details: 'https://7glyphs.com/portfolio/projects/rogue-travel',
    tools: [
      'js',
      'react',
      'redux',
      'html',
      'sass',
      'bem',
      'stripe',
      'webpack',
      'yarn',
    ],
    year: 2018,
    descriptionValues: [
      TECHNOLOGY_TITLE.react,
      TECHNOLOGY_TITLE.redux,
      FEATURE.reduxThunk,
      'Reselect',
      TECHNOLOGY_TITLE.stripe,
      FEATURE.pixelPerfect,
    ],
    images: {
      desktop: [
        [
          publicImg('projects/rogue-travel-desktop-first.webp'),
          publicImg('projects/rogue-travel-desktop-first@2x.webp'),
        ],
        [
          publicImg('projects/rogue-travel-desktop-second.webp'),
          publicImg('projects/rogue-travel-desktop-second@2x.webp'),
        ],
        [
          publicImg('projects/rogue-travel-desktop-third.webp'),
          publicImg('projects/rogue-travel-desktop-third@2x.webp'),
        ],
        [
          publicImg('projects/rogue-travel-desktop-fourth.webp'),
          publicImg('projects/rogue-travel-desktop-fourth@2x.webp'),
        ],
        [
          publicImg('projects/rogue-travel-desktop-fifth.webp'),
          publicImg('projects/rogue-travel-desktop-fifth@2x.webp'),
        ],
        [
          publicImg('projects/rogue-travel-desktop-sixth.webp'),
          publicImg('projects/rogue-travel-desktop-sixth@2x.webp'),
        ],
      ],
    },
  },
  'quarry-trucks': {
    details: 'https://7glyphs.com/portfolio/projects/quarry-trucks',
    tools: ['js', 'react', 'mobx', 'html', 'sass', 'bem', 'webpack', 'yarn'],
    year: 2018,
    descriptionValues: [TECHNOLOGY_TITLE.react, TECHNOLOGY_TITLE.mobx],
    images: {
      desktop: [
        [
          publicImg('projects/quarry-trucks@2x.jpg'),
          publicImg('projects/quarry-trucks-desktop-first@2x.jpg'),
        ],
        [
          publicImg('projects/quarry-trucks-desktop-second.jpg'),
          publicImg('projects/quarry-trucks-desktop-second@2x.jpg'),
        ],
        [
          publicImg('projects/quarry-trucks-desktop-third.jpg'),
          publicImg('projects/quarry-trucks-desktop-third@2x.jpg'),
        ],
      ],
    },
  },
  'service-packages': {
    url: 'https://7glyphs.com/approach/packages',
    tools: ['js', 'react', 'html', 'sass', 'bem', 'webpack', 'yarn'],
    year: 2018,
    descriptionValues: [FEATURE.pixelPerfect],
    images: {
      desktop: [
        [
          publicImg('projects/service-packages@2x.jpg'),
          publicImg('projects/service-packages-desktop-first@2x.jpg'),
        ],
        [
          publicImg('projects/service-packages-desktop-second.jpg'),
          publicImg('projects/service-packages-desktop-second@2x.jpg'),
        ],
        [
          publicImg('projects/service-packages-desktop-third.jpg'),
          publicImg('projects/service-packages-desktop-third@2x.jpg'),
        ],
      ],
      mobile: [
        [
          publicImg('projects/service-packages-mobile-first.jpg'),
          publicImg('projects/service-packages-mobile-first@2x.jpg'),
        ],
        [
          publicImg('projects/service-packages-mobile-second.jpg'),
          publicImg('projects/service-packages-mobile-second@2x.jpg'),
        ],
        [
          publicImg('projects/service-packages-mobile-third.jpg'),
          publicImg('projects/service-packages-mobile-third@2x.jpg'),
        ],
      ],
    },
  },
  '12-saffron': {
    details: 'https://7glyphs.com/portfolio/projects/12-saffron',
    tools: ['js', 'react', 'html', 'sass', 'bem', 'gulp', 'webpack', 'npm'],
    year: 2017,
    descriptionValues: [
      TECHNOLOGY_TITLE.gulp,
      TECHNOLOGY_TITLE.webpack,
      FEATURE.pixelPerfect,
    ],
    images: {
      desktop: [
        [
          publicImg('projects/12-saffron@2x.jpg'),
          publicImg('projects/12-saffron-desktop-first@2x.jpg'),
        ],
        [
          publicImg('projects/12-saffron-desktop-second.jpg'),
          publicImg('projects/12-saffron-desktop-second@2x.jpg'),
        ],
        [
          publicImg('projects/12-saffron-desktop-third.jpg'),
          publicImg('projects/12-saffron-desktop-third@2x.jpg'),
        ],
      ],
      mobile: [
        [
          publicImg('projects/12-saffron-mobile-first.jpg'),
          publicImg('projects/12-saffron-mobile-first@2x.jpg'),
        ],
        [
          publicImg('projects/12-saffron-mobile-second.jpg'),
          publicImg('projects/12-saffron-mobile-second@2x.jpg'),
        ],
        [
          publicImg('projects/12-saffron-mobile-third.jpg'),
          publicImg('projects/12-saffron-mobile-third@2x.jpg'),
        ],
      ],
    },
  },
  'whip-around': {
    details: 'https://7glyphs.com/portfolio/projects/whip-around',
    tools: [
      'php',
      'js',
      'jquery',
      'blade',
      'html',
      'css',
      'bootstrap',
      'laravel',
    ],
    year: 2017,
    descriptionValues: [
      TECHNOLOGY_TITLE.laravel,
      TECHNOLOGY_TITLE.blade,
      TECHNOLOGY_TITLE.bootstrap,
      TECHNOLOGY_TITLE.php,
      FEATURE.rest,
    ],
    images: {
      desktop: [
        [
          publicImg('projects/whip-around@2x.jpg'),
          publicImg('projects/whip-around-desktop@2x.jpg'),
        ],
      ],
      mobile: [
        [
          publicImg('projects/whip-around-mobile.jpg'),
          publicImg('projects/whip-around-mobile@2x.jpg'),
        ],
      ],
    },
  },
  'lazyaz-dashboard': {
    details: 'https://7glyphs.com/portfolio/projects/lazyaz',
    tools: [
      'php',
      'js',
      'jquery',
      'blade',
      'html',
      'css',
      'bootstrap',
      'laravel',
    ],
    year: 2017,
    descriptionValues: [
      TECHNOLOGY_TITLE.laravel,
      TECHNOLOGY_TITLE.blade,
      TECHNOLOGY_TITLE.bootstrap,
      FEATURE.rest,
      TECHNOLOGY_TITLE.php,
    ],
    images: {
      desktop: [
        [
          publicImg('projects/lazyaz-dashboard@2x.jpg'),
          publicImg('projects/lazyaz-dashboard-desktop@2x.jpg'),
        ],
      ],
      mobile: [
        [
          publicImg('projects/lazyaz-dashboard-mobile.jpg'),
          publicImg('projects/lazyaz-dashboard-mobile@2x.jpg'),
        ],
      ],
    },
  },
  lazyaz: {
    details: 'https://7glyphs.com/portfolio/projects/lazyaz',
    tools: [
      'js',
      'react',
      'redux',
      'html',
      'sass',
      'bem',
      'gulp',
      'webpack',
      'npm',
    ],
    year: 2017,
    descriptionValues: [
      TECHNOLOGY_TITLE.redux,
      'Google Places API',
      TECHNOLOGY_TITLE.gulp,
      TECHNOLOGY_TITLE.webpack,
      TECHNOLOGY_TITLE.react,
      FEATURE.reduxThunk,
      FEATURE.pixelPerfect,
    ],
    images: {
      desktop: [
        [
          publicImg('projects/lazyaz@2x.jpg'),
          publicImg('projects/lazyaz-desktop-first@2x.jpg'),
        ],
        [
          publicImg('projects/lazyaz-desktop-second.jpg'),
          publicImg('projects/lazyaz-desktop-second@2x.jpg'),
        ],
        [
          publicImg('projects/lazyaz-desktop-third.jpg'),
          publicImg('projects/lazyaz-desktop-third@2x.jpg'),
        ],
      ],
      mobile: [
        [
          publicImg('projects/lazyaz-mobile-first@2x.jpg'),
          publicImg('projects/lazyaz-mobile-first@2x.jpg'),
        ],
        [
          publicImg('projects/lazyaz-mobile-second.jpg'),
          publicImg('projects/lazyaz-mobile-second@2x.jpg'),
        ],
        [
          publicImg('projects/lazyaz-mobile-third.jpg'),
          publicImg('projects/lazyaz-mobile-third@2x.jpg'),
        ],
      ],
    },
  },
  '7glyphs': {
    tools: [
      'js',
      'react',
      'jquery',
      'html',
      'sass',
      'bem',
      'gulp',
      'webpack',
      'npm',
    ],
    year: 2017,
    descriptionValues: [
      TECHNOLOGY_TITLE.jquery,
      TECHNOLOGY_TITLE.react,
      TECHNOLOGY_TITLE.gulp,
      TECHNOLOGY_TITLE.webpack,
    ],
    images: {
      desktop: [
        [
          publicImg('projects/7glyphs@2x.jpg'),
          publicImg('projects/7glyphs-desktop-first@2x.jpg'),
        ],
        [
          publicImg('projects/7glyphs-desktop-second.jpg'),
          publicImg('projects/7glyphs-desktop-second@2x.jpg'),
        ],
        [
          publicImg('projects/7glyphs-desktop-third.jpg'),
          publicImg('projects/7glyphs-desktop-third@2x.jpg'),
        ],
      ],
      mobile: [
        [
          publicImg('projects/7glyphs-mobile-first.jpg'),
          publicImg('projects/7glyphs-mobile-first@2x.jpg'),
        ],
        [
          publicImg('projects/7glyphs-mobile-second.jpg'),
          publicImg('projects/7glyphs-mobile-second@2x.jpg'),
        ],
        [
          publicImg('projects/7glyphs-mobile-third.jpg'),
          publicImg('projects/7glyphs-mobile-third@2x.jpg'),
        ],
      ],
    },
  },
  msp: {
    url: 'https://navigator.smbn.ru',
    details: 'https://everpoint.ru/msp',
    tools: [
      'js',
      'react',
      'redux',
      'handlebars',
      'jquery',
      'html',
      'sass',
      'modules',
      'semantic',
      'webpack',
      'npm',
    ],
    year: 2016,
    descriptionValues: [
      TECHNOLOGY_TITLE.js,
      TECHNOLOGY_TITLE.css,
      TECHNOLOGY_TITLE.react,
      'Django',
      'PDF',
    ],
    images: {
      desktop: [
        [
          publicImg('projects/msp@2x.jpg'),
          publicImg('projects/msp-desktop-first@2x.jpg'),
        ],
        [
          publicImg('projects/msp-desktop-second.jpg'),
          publicImg('projects/msp-desktop-second@2x.jpg'),
        ],
        [
          publicImg('projects/msp-desktop-third.jpg'),
          publicImg('projects/msp-desktop-third@2x.jpg'),
        ],
      ],
    },
  },
}

export default PROJECT_DETAILS
