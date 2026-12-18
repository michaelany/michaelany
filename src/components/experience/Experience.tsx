import type {ReactElement} from 'react'
import {Sections} from '#components/common'
import Work from './Work'
import Timeline from './Timeline'

export default function Experience(): ReactElement {
  return <Sections firstSection={<Work />} secondSection={<Timeline />} />
}
