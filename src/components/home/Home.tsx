import {Sections} from '#components/common'
import Greeting from './Greeting'
import Banner from './Banner'

interface IHomeProps {
  isStacked: boolean
  deferLaptop: boolean
}

export default function Home({isStacked, deferLaptop}: IHomeProps) {
  return (
    <Sections
      firstSection={<Greeting />}
      secondSection={<Banner isStacked={isStacked} deferLaptop={deferLaptop} />}
    />
  )
}
