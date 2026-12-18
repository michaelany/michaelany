import ReactTilt from 'react-parallax-tilt'
import type {AllHTMLAttributes, ElementType, ReactElement} from 'react'

import {IS_MOBILE_DEVICE} from '#utils/constants'
import {DURATION} from '#styles/tokens'

interface ITiltProps extends AllHTMLAttributes<HTMLElement> {
  children: ReactElement
  el?: ElementType
  speed?: number
}

export default function Tilt({
  children,
  className,
  el: Element,
  speed = DURATION.longest,
  ...props
}: ITiltProps): ReactElement {
  const content = Element ? (
    <Element {...props} className={IS_MOBILE_DEVICE ? className : undefined}>
      {children}
    </Element>
  ) : (
    children
  )
  return IS_MOBILE_DEVICE ? (
    content
  ) : (
    <ReactTilt
      className={className}
      scale={1.05}
      tiltMaxAngleX={10}
      tiltMaxAngleY={10}
      transitionSpeed={speed}
    >
      {content}
    </ReactTilt>
  )
}
