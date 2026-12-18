import {
  useMemo,
  type ReactNode,
  type AllHTMLAttributes,
  type ElementType,
  type ReactElement,
} from 'react'
import cn from 'clsx'
import {useInView} from 'react-intersection-observer'

import './Animate.scss'
import {DURATION, EASING} from '#styles/tokens'
import {RANDOM_EFFECTS} from '#utils/constants'
import type {TEffect} from '#utils/types'

interface IAnimateProps extends AllHTMLAttributes<HTMLElement> {
  children: ReactNode
  el?: ElementType
  effect?: TEffect | 'random'
  duration?: keyof typeof DURATION
  delay?: number
  easing?: keyof typeof EASING
  isAnimatedOnMount?: boolean
}

export default function Animate({
  children,
  className,
  el: Element = 'div',
  effect = 'bottom',
  duration = 'medium',
  delay = 0,
  easing = 'inOut',
  isAnimatedOnMount = false,
  ...props
}: IAnimateProps): ReactElement {
  const {ref: elementRef, inView: isInView} = useInView({
    triggerOnce: true,
    fallbackInView: true,
    rootMargin: '0px 0px -24px 0px',
    skip: isAnimatedOnMount,
  })
  const resolvedEffect = useMemo(
    () =>
      effect === 'random'
        ? RANDOM_EFFECTS[Math.floor(Math.random() * RANDOM_EFFECTS.length)]
        : effect,
    [effect]
  )

  const animationName =
    resolvedEffect === 'plain'
      ? 'fadeIn'
      : `fadeIn${resolvedEffect.charAt(0).toUpperCase()}${resolvedEffect.slice(1)}`

  const style =
    isAnimatedOnMount || isInView
      ? {
          animation: `${animationName} ${DURATION[duration]}ms ${EASING[easing]} ${delay}ms both`,
        }
      : undefined

  return (
    <Element
      {...props}
      ref={elementRef}
      className={cn(className, 'Animate')}
      style={style}
    >
      {children}
    </Element>
  )
}
