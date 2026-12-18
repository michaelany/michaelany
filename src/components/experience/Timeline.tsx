import {useRef, type ReactElement} from 'react'
import {useTranslation, Trans} from 'react-i18next'
import {
  useMediaQuery,
  Stepper,
  Step,
  StepLabel,
  StepContent,
  Fab,
  Paper,
  Stack,
} from '@mui/material'
import {
  WorkHistoryRounded as WorkHistoryIcon,
  ArrowForwardRounded as ArrowForwardIcon,
  ArrowBackRounded as ArrowBackIcon,
  RefreshRounded as RefreshIcon,
} from '@mui/icons-material'

import './Timeline.scss'
import {useStore} from '#components/base/StoreProvider'
import {Animate, Section} from '#components/common'
import {getPeriodDateTime, scrollToView, tPeriodPart} from '#utils/helpers'
import {QUERY_BREAKPOINT, ROUTE} from '#utils/constants'
import TIMELINE_STEPS from '#data/timeline'

export default function Timeline(): ReactElement {
  const {t} = useTranslation()
  const md = useMediaQuery(QUERY_BREAKPOINT.md)
  const sectionRef = useRef<HTMLElement>(null)
  const [step = TIMELINE_STEPS.length - 1, setStep] = useStore().timelineStep

  const handleNext = () => setStep(step + 1)

  const handleBack = () => setStep(step - 1)

  const handleReset = () => {
    setStep(0)
    if (sectionRef.current) scrollToView(sectionRef.current)
  }

  return (
    <Section
      aside
      colorful
      sectionRef={sectionRef}
      prevTo={ROUTE.skills}
      nextTo={ROUTE.portfolio}
    >
      <Animate
        effect={md ? undefined : 'right'}
        duration={md ? undefined : 'long'}
      >
        <Paper className="Timeline">
          <Stack component="h2" className="Timeline-Title">
            <WorkHistoryIcon
              className="Colorful Colorful_muted"
              fontSize="small"
            />
            {t('experience.subtitle')}
          </Stack>
          <Stepper
            className="Timeline-Stepper"
            activeStep={step}
            orientation="vertical"
          >
            {TIMELINE_STEPS.map((item, index) => (
              <Step key={index}>
                <StepLabel>
                  <span className="Timeline-Time">
                    <time dateTime={getPeriodDateTime(item.period.from)}>
                      {tPeriodPart(t, item.period.from)}
                    </time>
                    {item.period.to ? (
                      <>
                        {' — '}
                        <time dateTime={getPeriodDateTime(item.period.to)}>
                          {tPeriodPart(t, item.period.to)}
                        </time>
                      </>
                    ) : (
                      index === TIMELINE_STEPS.length - 1 && ' — ...'
                    )}
                  </span>
                </StepLabel>
                <StepContent>
                  <p className="Timeline-Text">
                    <Trans
                      i18nKey={`experience.stepper.step${index + 1}`}
                      values={item.values}
                      components={transComponents}
                    />
                    .
                  </p>
                  <Stack>
                    <Fab
                      className="Timeline-Button"
                      size="medium"
                      aria-label={t('experience.back')}
                      disabled={step === 0}
                      onClick={handleBack}
                    >
                      <ArrowBackIcon className="Timeline-ButtonIcon" />
                    </Fab>
                    <Fab
                      className="Timeline-Button"
                      size="medium"
                      aria-label={t('experience.next')}
                      onClick={handleNext}
                    >
                      <ArrowForwardIcon className="Timeline-ButtonIcon" />
                    </Fab>
                  </Stack>
                </StepContent>
              </Step>
            ))}
            {step === TIMELINE_STEPS.length && (
              <>
                <p className="Timeline-Text Timeline-Text_last">
                  {t('experience.continue')} ✌️...
                </p>
                <Fab
                  className="Timeline-Button"
                  size="medium"
                  aria-label={t('experience.refresh')}
                  onClick={handleReset}
                >
                  <RefreshIcon className="Timeline-ButtonIcon Timeline-ButtonIcon_refresh" />
                </Fab>
              </>
            )}
          </Stepper>
        </Paper>
      </Animate>
    </Section>
  )
}

const transComponents = [<strong />]
