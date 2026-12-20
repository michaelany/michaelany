import {Avatar, Chip, Stack} from '@mui/material'
import {useColorScheme} from '@mui/material/styles'
import type {ReactElement} from 'react'

import {getTechnology, getTechnologyImages} from '#data/technologies'
import type {ITechnology, TTechnologyName} from '#utils/types'

interface ITechnologyChipsProps {
  tools: TTechnologyName[]
}

interface ITechnologyChipProps {
  technology: ITechnology
}

export default function TechnologyChips({
  tools,
}: ITechnologyChipsProps): ReactElement {
  return (
    <Stack component="ul">
      {tools.map(name => (
        <TechnologyChip key={name} technology={getTechnology(name)} />
      ))}
    </Stack>
  )
}

const TechnologyChip = ({technology}: ITechnologyChipProps): ReactElement => {
  const {colorScheme} = useColorScheme()

  const isDark = colorScheme === 'dark'
  const [src] = getTechnologyImages(technology, isDark)

  return (
    <Chip
      component="li"
      className={`Chip Chip_color_${technology.color}`}
      avatar={<Avatar src={src} alt={technology.label} />}
      label={technology.label}
    />
  )
}
