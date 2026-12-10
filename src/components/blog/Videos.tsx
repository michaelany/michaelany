import {useTranslation} from 'react-i18next'
import {useMediaQuery} from '@mui/material'

import VIDEOS from '#data/videos'
import {useStore} from '#components/base/StoreProvider'
import {FilterTabs} from '#components/common'
import {QUERY_BREAKPOINT} from '#utils/constants'
import VideoLink from './VideoLink'
import type {IWidth, TLng, IVideo, TVideoSort} from '#utils/types'

export default function Videos() {
  const {t, i18n} = useTranslation()
  const [sort, setSort] = useStore().videoSort
  const width: IWidth = {
    lg: useMediaQuery(QUERY_BREAKPOINT.lg),
    md: useMediaQuery(QUERY_BREAKPOINT.md),
    sm: useMediaQuery(QUERY_BREAKPOINT.sm),
  }

  const sortedVideos = getSortedVideos(VIDEOS, sort)

  return (
    <>
      <FilterTabs
        ariaLabel={t('blog.sortLabel')}
        values={sorts}
        value={sort}
        getLabel={option => t(`blog.sort.${option}`)}
        onChange={setSort}
      />
      <ul className="Cards">
        {sortedVideos.map((video, index) => (
          <VideoLink
            key={`${video.name}-${sort}`}
            t={t}
            lng={i18n.language as TLng}
            width={width}
            index={index}
            video={video}
          />
        ))}
      </ul>
    </>
  )
}

const getSortedVideos = (videos: IVideo[], sort: TVideoSort): IVideo[] => {
  if (sort === 'old') return videos
  const sortedVideos = videos.slice()
  sortedVideos.sort((a, b) => {
    return a.date > b.date ? -1 : b.date > a.date ? 1 : 0
  })
  return sortedVideos
}

const sorts: TVideoSort[] = ['new', 'old']
