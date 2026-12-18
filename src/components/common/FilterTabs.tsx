import type {
  ComponentProps,
  CSSProperties,
  SyntheticEvent,
  ReactElement,
} from 'react'
import {Tab, Tabs, Typography} from '@mui/material'

import './FilterTabs.scss'

interface IFilterTabsProps<T extends string> {
  ariaLabel: string
  values: T[]
  value: T
  getLabel: (value: T) => string
  onChange: (value: T) => void
}

export default function FilterTabs<T extends string>({
  ariaLabel,
  values,
  value,
  getLabel,
  onChange,
}: IFilterTabsProps<T>): ReactElement {
  const handleChange = (_: SyntheticEvent, nextValue: T) => onChange(nextValue)

  const labels = values.map(option => (
    <Typography
      key={option}
      className="FilterTabs-Label"
      component="span"
      variant="button"
    >
      {getLabel(option)}
    </Typography>
  ))

  return (
    <Tabs
      className="FilterTabs"
      aria-label={ariaLabel}
      value={value}
      slots={{indicator: FilterTabsIndicator}}
      slotProps={{indicator: {children: labels}}}
      onChange={handleChange}
    >
      {values.map((option, index) => (
        <Tab key={option} value={option} label={labels[index]} />
      ))}
    </Tabs>
  )
}

const FilterTabsIndicator = ({
  children,
  style,
}: ComponentProps<'span'>): ReactElement | null => {
  const {left, width} = style ?? {}
  if (typeof left !== 'number' || typeof width !== 'number' || width <= 0)
    return null

  const indicatorStyle = {
    '--tabs-target': `${left}px`,
    '--tabs-width': `${width}px`,
  } as CSSProperties

  return (
    <span
      className="FilterTabs-Indicator"
      aria-hidden="true"
      style={indicatorStyle}
    >
      {children}
    </span>
  )
}
