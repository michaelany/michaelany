import type {ReactElement} from 'react'
import {Navigate, useParams} from 'react-router-dom'
import {useTranslation} from 'react-i18next'

import './Video.scss'
import {Panel, Animate, Section} from '#components/common'
import VIDEOS from '#data/videos'
import {ROUTE} from '#utils/constants'
import VideoDate from './VideoDate'

export default function Video(): ReactElement {
  const {video: videoName} = useParams()
  const {t} = useTranslation()

  const video = VIDEOS.find(video => video.name === videoName)

  if (!video) return <Navigate replace to={ROUTE.blog} />

  const videoKey = `blog.video.${video.name}`

  return (
    <Section prevTo={ROUTE.blog}>
      <div>
        <div className="Video-Player">
          <Panel className="Video-Panel">
            <iframe
              className="Video-Frame"
              allowFullScreen
              src={video.src}
              title="YouTube video player"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope"
            />
          </Panel>
        </div>
        <h1 className="Title Title_fadeInBottom Title_mediumIndent">
          {t(`${videoKey}.title`, {replace: ['|']})}
        </h1>
        <Animate el="p" className="Video-Text Text">
          {t(
            `${videoKey}.text`,
            video.textValues ? {replace: video.textValues} : undefined
          )}
          .
        </Animate>
        <Animate>
          <VideoDate withIcon date={video.date} />
        </Animate>
      </div>
    </Section>
  )
}
