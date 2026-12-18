import type {ReactElement} from 'react'
import {useTranslation} from 'react-i18next'
import {Tooltip} from '@mui/material'
import {ChatRounded as ChatIcon} from '@mui/icons-material'

import {Section} from '#components/common'
import {ROUTE} from '#utils/constants'
import {DURATION} from '#styles/tokens'
import Projects from './Projects'

export default function Portfolio(): ReactElement {
  const {t} = useTranslation()

  return (
    <Section wide prevTo={ROUTE.experience} nextTo={ROUTE.blog}>
      <div>
        <h1 className="Title Title_withIcon">
          {t('title.portfolio')}
          <Tooltip
            title={t('portfolio.limit', {replace: ['NDA', '👀']})}
            enterDelay={0}
            enterTouchDelay={0}
            leaveTouchDelay={DURATION.lingering}
          >
            <div className="TitleIconWrapper">
              <ChatIcon />
            </div>
          </Tooltip>
        </h1>
        <Projects />
      </div>
    </Section>
  )
}
