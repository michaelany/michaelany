import {useEffect, useRef, useState, type ReactElement} from 'react'
import {useInView} from 'react-intersection-observer'
import ReactSnowfall from 'react-snowfall'

import './Snowfall.scss'

export default function Snowfall(): ReactElement {
  const [snowflakeCount, setSnowflakeCount] = useState(0)
  const areaRef = useRef<HTMLDivElement>(null)
  const {ref: snowfallRef, inView: isInView} = useInView({
    fallbackInView: true,
    rootMargin: '150px 0px',
  })

  useEffect(() => {
    const area = areaRef.current
    if (!area) return

    const observer = new ResizeObserver(([entry]) => {
      const {width, height} = entry.contentRect
      setSnowflakeCount(getSnowflakeCount(width, height))
    })
    observer.observe(area)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={snowfallRef} className="Snowfall" aria-hidden>
      <div ref={areaRef} className="Snowfall-Area">
        {isInView && snowflakeCount > 0 && (
          <ReactSnowfall
            snowflakeCount={snowflakeCount}
            color="rgba(255, 255, 255, 0.75)"
          />
        )}
      </div>
    </div>
  )
}

const getSnowflakeCount = (width: number, height: number): number => {
  if (!width || !height) return 0
  const count = (width * height) / 2500
  return Math.min(600, Math.max(10, Math.round(count / 10) * 10))
}
