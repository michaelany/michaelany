import type {ReactElement} from 'react'
import {Dialog, Button, Grow} from '@mui/material'
import {
  MarkEmailReadRounded as MessageSentIcon,
  ThumbUpRounded as ThumbUpIcon,
} from '@mui/icons-material'
import type {TFunction} from 'i18next'

import './SuccessDialog.scss'

interface ISuccessDialogProps {
  t: TFunction
  open: boolean
  onClose: () => void
}

export default function SuccessDialog({
  t,
  open,
  onClose,
}: ISuccessDialogProps): ReactElement {
  return (
    <Dialog
      open={open}
      maxWidth={false}
      slots={{transition: Grow}}
      slotProps={{paper: {className: 'SuccessDialog-Paper'}}}
      onClose={onClose}
    >
      <div className="SuccessDialog">
        <MessageSentIcon className="SuccessDialog-Icon" />
        <h2 className="SuccessDialog-Title">{t('contact.success.thank')}!</h2>
        <p className="MainText MainText_noAnimation">
          {t('contact.success.callback')}.
        </p>
        <Button
          className="Button Button_color_green"
          size="large"
          endIcon={<ThumbUpIcon />}
          onClick={onClose}
        >
          {t('contact.success.ok')}
        </Button>
      </div>
    </Dialog>
  )
}
