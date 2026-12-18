import type {ReactElement} from 'react'
import type SwiperCore from 'swiper'
import {Swiper, SwiperSlide} from 'swiper/react'
import {Autoplay, Controller} from 'swiper/modules'
import type {TFunction} from 'i18next'
import type {SwiperOptions} from 'swiper/types'
import 'swiper/css'

import './Carousel.scss'
import PhoneSvg from '#assets/images/phone.svg?react'
import {Animate, Panel} from '#components/common'
import {DURATION} from '#styles/tokens'
import type {TProjectName, TScreenshot} from '#utils/types'

interface ICarouselProps {
  mobile?: boolean
  mobileOnly?: boolean
  t: TFunction
  md: boolean
  name: TProjectName
  images: TScreenshot[]
  swiper: SwiperCore | null
  onSwiper: (swiper: SwiperCore) => void
}

export default function Carousel(props: ICarouselProps): ReactElement {
  if (props.mobile)
    return (
      <Animate className="Carousel Carousel_type_mobile">
        <div className="Carousel-Block">
          <Content {...props} />
        </div>
        <PhoneSvg className="Carousel-Svg" />
      </Animate>
    )

  return (
    <Animate
      className="Carousel Carousel_type_desktop"
      effect={props.md ? 'bottom' : 'right'}
      duration={props.md ? undefined : 'long'}
    >
      <Panel>
        <div className="Carousel-Block">
          <Content {...props} />
        </div>
      </Panel>
    </Animate>
  )
}

const Content = ({
  t,
  mobile,
  mobileOnly,
  name,
  images,
  swiper,
  onSwiper,
}: ICarouselProps): ReactElement | ReactElement[] => {
  const autoplay = Boolean(!mobile || mobileOnly)

  const imageElements = images.map((image, index) => {
    const caption = `${t('portfolio.screenshot')} ${
      mobile ? `${t('portfolio.mobile')} ` : ''
    }${t('portfolio.screen')} "${t(`portfolio.project.${name}.title`)}"`
    return (
      <SwiperSlide key={image[0]} tag="figure">
        <img
          className="Carousel-Image"
          width={mobile ? 193 : 800}
          height={mobile ? 335 : 500}
          src={image[0]}
          srcSet={image[1] && `${image[1]} 2x`}
          alt={`${caption} ${index + 1}`}
          draggable={false}
          loading="lazy"
        />
      </SwiperSlide>
    )
  })

  return images.length > 1 ? (
    <Swiper
      {...swiperOptions}
      controller={{control: swiper}}
      autoplay={autoplay ? autoplayOptions : undefined}
      modules={autoplay ? [Controller, Autoplay] : [Controller]}
      onSwiper={onSwiper}
    >
      {imageElements}
    </Swiper>
  ) : (
    imageElements
  )
}

const swiperOptions: SwiperOptions = {
  grabCursor: true,
  loop: true,
  speed: 1500,
}

const autoplayOptions = {delay: DURATION.lingering}
