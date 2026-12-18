import {useState, useEffect, type ReactElement} from 'react'
import {Trans} from 'react-i18next'
import {
  Snackbar,
  IconButton,
  useMediaQuery,
  type SnackbarOrigin,
} from '@mui/material'
import {CloseRounded as CloseIcon} from '@mui/icons-material'

import './Message.scss'
import {QUERY_BREAKPOINT} from '#utils/constants'
import {DURATION} from '#styles/tokens'

export default function Message(): ReactElement {
  const [open, setOpen] = useState(false)
  const md = useMediaQuery(QUERY_BREAKPOINT.md)

  useEffect(() => {
    if (sessionStorage.messageChecked) return
    setTimeout(setOpen, DURATION.longest, true)
  }, [])

  const handleClose = () => {
    sessionStorage.setItem('messageChecked', JSON.stringify(true))
    setOpen(false)
  }

  const anchorOrigin: SnackbarOrigin = {
    vertical: 'top',
    horizontal: md ? 'center' : 'right',
  }

  return (
    <Snackbar
      className="Message"
      open={open}
      anchorOrigin={anchorOrigin}
      message={
        <>
          <p>
            <Trans i18nKey="message.newYear" components={transComponents} />
          </p>
          <IconButton
            className="Message-Close"
            aria-label="Close"
            onClick={handleClose}
          >
            <CloseIcon className="Message-CloseIcon" />
          </IconButton>
        </>
      }
    />
  )
}

const transComponents = [<strong />]
