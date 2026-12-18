import {useEffect, useRef, type ReactElement} from 'react'
import {Drawer as MuiDrawer} from '@mui/material'

import './Drawer.scss'
import {Navigation} from '#components/common'

interface IDrawerProps {
  open: boolean
  onClose: () => void
  onExited: () => void
}

export default function Drawer({
  open,
  onClose,
  onExited,
}: IDrawerProps): ReactElement {
  const paperRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // focus the drawer after mui updates aria-hidden on its siblings
    if (open) paperRef.current?.focus({preventScroll: true})
  }, [open])

  const handleClose = () => {
    const {activeElement} = document
    if (
      activeElement instanceof HTMLElement &&
      paperRef.current?.contains(activeElement)
    )
      activeElement.blur()
    onClose()
  }

  return (
    <MuiDrawer
      disableAutoFocus
      disableRestoreFocus
      open={open}
      slotProps={{
        paper: {ref: paperRef, className: 'Drawer-Paper'},
        transition: {onExited},
      }}
      onClose={handleClose}
    >
      <Navigation onClose={handleClose} />
    </MuiDrawer>
  )
}
