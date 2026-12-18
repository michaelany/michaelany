import {
  useState,
  useRef,
  type ChangeEvent,
  type SubmitEvent,
  type ReactElement,
} from 'react'
import {useTranslation} from 'react-i18next'
import ReCAPTCHA from 'react-google-recaptcha'
import emailjs from 'emailjs-com'
import {
  TextField,
  Button,
  InputAdornment,
  Fade,
  CircularProgress,
  Snackbar,
  type InputProps,
} from '@mui/material'
import {
  PersonRounded as PersonIcon,
  MailRounded as MailIcon,
  SendRounded as SendIcon,
} from '@mui/icons-material'

import './ContactForm.scss'
import {Animate} from '#components/common'
import SuccessDialog from './SuccessDialog'

type TFieldName = keyof typeof field

export default function ContactForm(): ReactElement {
  const {t} = useTranslation()
  const [successDialogOpen, setSuccessDialogOpen] = useState(false)
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
  })
  const [loading, setLoading] = useState(false)
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState(initialErrors)
  const fieldRefs = {
    name: useRef<HTMLInputElement>(null),
    email: useRef<HTMLInputElement>(null),
    message: useRef<HTMLTextAreaElement>(null),
  }
  const recaptchaRef = useRef<ReCAPTCHA>(null)

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    const newErrors = {...initialErrors}
    for (const name of fieldNames) {
      newErrors[name] = !isFieldValid(name, values[name])
    }
    const firstError = fieldNames.find(name => newErrors[name])
    if (firstError) {
      fieldRefs[firstError].current?.focus()
      setErrors(newErrors)
      return
    }
    setLoading(true)
    try {
      const recaptcha = recaptchaRef.current
      if (!recaptcha) throw {text: 'reCAPTCHA error'}
      const token = await recaptcha.executeAsync()
      recaptcha.reset()
      await emailjs.send(
        import.meta.env.VITE_EMAIL_JS_SERVICE_ID,
        import.meta.env.VITE_EMAIL_JS_TEMPLATE_ID,
        {...values, 'g-recaptcha-response': token},
        import.meta.env.VITE_EMAIL_JS_USER_ID
      )
      setSuccessDialogOpen(true)
      setValues(initialValues)
    } catch (error) {
      const message =
        error &&
        typeof error === 'object' &&
        'text' in error &&
        typeof error.text === 'string'
          ? error.text
          : undefined
      setSnackbar({open: true, message: message || t('other.error')})
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const {name, value} = e.target
    if (!isFieldName(name)) return

    setValues({...values, [name]: value})
    if (errors[name] && isFieldValid(name, value)) {
      setErrors({...errors, [name]: false})
    }
  }

  const handleSuccessDialogClose = () => {
    setSuccessDialogOpen(false)
  }

  const handleSnackbarClose = () => {
    setSnackbar(state => ({...state, open: false}))
  }

  return (
    <>
      <Animate
        el="form"
        className="ContactForm"
        noValidate
        effect="bottom"
        onSubmit={handleSubmit}
      >
        <div className="ContactForm-Fields">
          <div className="ContactForm-Row">
            <TextField
              fullWidth
              name={field.name}
              label={t('contact.form.name')}
              variant="filled"
              slotProps={{
                inputLabel: inputLabelProps,
                input: inputProps.name,
                htmlInput: {
                  className: 'ContactForm-Value',
                  ref: fieldRefs.name,
                },
              }}
              value={values.name}
              error={errors.name}
              onChange={handleChange}
            />
            <TextField
              fullWidth
              name={field.email}
              type="email"
              label="Email"
              variant="filled"
              slotProps={{
                inputLabel: inputLabelProps,
                input: inputProps.email,
                htmlInput: {
                  className: 'ContactForm-Value',
                  ref: fieldRefs.email,
                },
              }}
              value={values.email}
              error={errors.email}
              onChange={handleChange}
            />
          </div>
          <TextField
            fullWidth
            multiline
            name={field.message}
            label={t('contact.form.message')}
            minRows={5}
            variant="filled"
            slotProps={{
              inputLabel: inputLabelProps,
              input: inputProps.message,
              htmlInput: {ref: fieldRefs.message},
            }}
            value={values.message}
            error={errors.message}
            onChange={handleChange}
          />
          <p>This site is protected by reCAPTCHA.</p>
        </div>
        <Button
          className="ContactForm-Submit Button Button_contrast"
          fullWidth
          type="submit"
          size="large"
          endIcon={<SendIcon />}
          disabled={loading}
        >
          <span>{t('contact.form.send')}</span>
          <Fade in={loading}>
            <div className="ContactForm-Loader">
              <CircularProgress
                className="ContactForm-Progress"
                size="2.25rem"
              />
            </div>
          </Fade>
        </Button>
      </Animate>
      <ReCAPTCHA
        ref={recaptchaRef}
        size="invisible"
        sitekey={import.meta.env.VITE_GOOGLE_RECAPTCHA_KEY}
      />
      <SuccessDialog
        t={t}
        open={successDialogOpen}
        onClose={handleSuccessDialogClose}
      />
      <Snackbar
        open={snackbar.open}
        message={snackbar.message}
        onClose={handleSnackbarClose}
      />
    </>
  )
}

const isFieldName = (name: string): name is TFieldName =>
  Object.hasOwn(field, name)

const isFieldValid = (name: TFieldName, value: string): boolean =>
  Boolean(value.trim()) && (name !== field.email || emailRegExp.test(value))

const field = {
  name: 'name',
  email: 'email',
  message: 'message',
} as const

const fieldNames = Object.values(field)

const initialValues: Record<TFieldName, string> = {
  name: '',
  email: '',
  message: '',
}

const initialErrors: Record<TFieldName, boolean> = {
  name: false,
  email: false,
  message: false,
}

const emailRegExp = /.+@.+\..+/i

const inputLabelProps = {className: 'ContactForm-Label'}

const filledInputProps = {
  className: 'ContactForm-Input',
  disableUnderline: true,
}

const inputProps: Record<TFieldName, InputProps> = {
  name: {
    ...filledInputProps,
    endAdornment: (
      <InputAdornment position="end">
        <PersonIcon />
      </InputAdornment>
    ),
  },
  email: {
    ...filledInputProps,
    endAdornment: (
      <InputAdornment position="end">
        <MailIcon />
      </InputAdornment>
    ),
  },
  message: filledInputProps,
}
