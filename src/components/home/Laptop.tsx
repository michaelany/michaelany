import {
  useEffect,
  useRef,
  useState,
  type KeyboardEventHandler,
  type RefObject,
  type ReactElement,
} from 'react'
import {useTranslation} from 'react-i18next'
import type {TFunction} from 'i18next'
import {useInView} from 'react-intersection-observer'
import cn from 'clsx'
import {CircularProgress, Fab, Fade} from '@mui/material'
import {
  PauseRounded as PauseIcon,
  PlayArrowRounded as PlayIcon,
  ViewInArRounded as ControlIcon,
} from '@mui/icons-material'

import './Laptop.scss'
import FrameCorner from '#assets/images/frame-corner.svg?react'
import {Tooltip} from '#components/common'
import {DURATION} from '#styles/tokens'
import type {ILaptopScene} from '#utils/laptop/laptopScene'
import LaptopSpeedControl from './LaptopSpeedControl'

interface ILaptopProps {
  deferScene: boolean
}

interface IStageProps {
  canvasRef: RefObject<HTMLCanvasElement | null>
  interactionRef: RefObject<HTMLDivElement | null>
  lidHotspotRef: RefObject<HTMLButtonElement | null>
  t: TFunction
  status: TLaptopStatus
  isLidOpen: boolean
  isManualControlEnabled: boolean
  onSceneEntered: () => void
  onInteractionKeyDown: KeyboardEventHandler<HTMLDivElement>
  onLidToggle: () => void
}

type TLaptopStatus = 'loading' | 'ready' | 'failed'

export default function Laptop({deferScene}: ILaptopProps): ReactElement {
  const {t} = useTranslation()
  const [status, setStatus] = useState<TLaptopStatus>('loading')
  const [canLoadScene, setCanLoadScene] = useState(!deferScene)
  const [isLidOpen, setIsLidOpen] = useState(true)
  const [isManualControlEnabled, setIsManualControlEnabled] = useState(false)
  const [isPlaying, setIsPlaying] = useState(true)
  const [animationSpeed, setAnimationSpeed] = useState(1)
  const [isSpeedPanelOpen, setIsSpeedPanelOpen] = useState(false)
  const {ref: containerRef, inView: isInView} = useInView({
    skip: !canLoadScene,
    triggerOnce: true,
    rootMargin: '150px',
  })
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const interactionRef = useRef<HTMLDivElement>(null)
  const lidHotspotRef = useRef<HTMLButtonElement>(null)
  const controlsRef = useRef<HTMLDivElement>(null)
  const sceneRef = useRef<ILaptopScene>(null)

  useEffect(() => {
    if (!deferScene) return

    const timer = window.setTimeout(
      () => setCanLoadScene(true),
      DURATION.medium
    )
    return () => window.clearTimeout(timer)
  }, [deferScene])

  useEffect(() => {
    if (!isInView) return

    const canvas = canvasRef.current
    const interaction = interactionRef.current
    const lidHotspot = lidHotspotRef.current
    if (!canvas || !interaction || !lidHotspot) return

    const controller = new AbortController()
    const {signal} = controller

    const handleSceneError = () => {
      if (signal.aborted) return
      controller.abort()
      sceneRef.current = null
      setIsManualControlEnabled(false)
      setIsSpeedPanelOpen(false)
      setStatus('failed')
    }

    import('#utils/laptop/laptopScene')
      .then(async ({createLaptopScene}) => {
        if (signal.aborted) return
        const scene = await createLaptopScene({
          signal,
          canvas,
          interaction,
          lidHotspot,
          onError: handleSceneError,
          onPlayingChange: setIsPlaying,
        })
        if (signal.aborted) return
        sceneRef.current = scene
        setStatus('ready')
      })
      .catch(handleSceneError)

    return () => {
      controller.abort()
      sceneRef.current = null
    }
  }, [isInView])

  const handleSpeedChange = (speed: number) => {
    sceneRef.current?.setAnimationSpeed(speed)
    setAnimationSpeed(speed)
  }

  const handleLidToggle = () => {
    const isOpen = !isLidOpen
    sceneRef.current?.setIsLidOpen(isOpen)
    setIsLidOpen(isOpen)
  }

  const handleControlToggle = () => {
    const isEnabled = !isManualControlEnabled
    sceneRef.current?.setIsManualControlEnabled(isEnabled)
    setIsManualControlEnabled(isEnabled)
  }

  const handlePlaybackToggle = () => sceneRef.current?.setIsPlaying(!isPlaying)

  const handleSceneEntered = () => sceneRef.current?.start()

  const handleInteractionKeyDown: KeyboardEventHandler<HTMLDivElement> = e => {
    if (sceneRef.current?.handleKey(e.key)) e.preventDefault()
  }

  const isReady = status === 'ready'
  const isLoading = status === 'loading'
  const isFailed = status === 'failed'

  return (
    <div
      ref={containerRef}
      className={cn('Laptop', isManualControlEnabled && 'Laptop_interactive')}
    >
      <div className="Laptop-Stage">
        <Fade unmountOnExit in={!isReady} timeout={DURATION.short}>
          <div
            className={cn('Laptop-Poster', isFailed && 'Laptop-Poster_failed')}
            role={isFailed ? 'img' : undefined}
            aria-label={isFailed ? 'MacBook Pro' : undefined}
          />
        </Fade>
        {isLoading && (
          <div className="Laptop-Loading">
            <CircularProgress
              size="2.5rem"
              color="inherit"
              aria-label={t('home.laptop.loading')}
            />
          </div>
        )}
        <Stage
          canvasRef={canvasRef}
          interactionRef={interactionRef}
          lidHotspotRef={lidHotspotRef}
          t={t}
          status={status}
          isLidOpen={isLidOpen}
          isManualControlEnabled={isManualControlEnabled}
          onSceneEntered={handleSceneEntered}
          onInteractionKeyDown={handleInteractionKeyDown}
          onLidToggle={handleLidToggle}
        />
      </div>
      <div ref={controlsRef} className="Laptop-Controls">
        <Tooltip
          title={
            isSpeedPanelOpen
              ? ''
              : t(
                  isManualControlEnabled
                    ? 'home.laptop.disableControl'
                    : 'home.laptop.enableControl'
                )
          }
        >
          <Fab
            className="Laptop-Control OutlinedButton"
            disabled={!isReady}
            aria-label={t('home.laptop.control')}
            aria-pressed={isManualControlEnabled}
            onClick={handleControlToggle}
          >
            <ControlIcon />
          </Fab>
        </Tooltip>
        <Tooltip
          title={
            isSpeedPanelOpen
              ? ''
              : t(isPlaying ? 'home.laptop.pause' : 'home.laptop.play')
          }
        >
          <Fab
            className="Laptop-Control OutlinedButton"
            disabled={!isReady}
            aria-label={t(
              isPlaying
                ? 'home.laptop.pauseAnimation'
                : 'home.laptop.playAnimation'
            )}
            onClick={handlePlaybackToggle}
          >
            {isPlaying ? <PauseIcon /> : <PlayIcon />}
          </Fab>
        </Tooltip>
        <LaptopSpeedControl
          anchorRef={controlsRef}
          triggerClassName="Laptop-Control OutlinedButton"
          t={t}
          animationSpeed={animationSpeed}
          isReady={isReady}
          isOpen={isSpeedPanelOpen}
          onOpenChange={setIsSpeedPanelOpen}
          onSpeedChange={handleSpeedChange}
        />
      </div>
    </div>
  )
}

const Stage = ({
  canvasRef,
  interactionRef,
  lidHotspotRef,
  t,
  status,
  isLidOpen,
  isManualControlEnabled,
  onSceneEntered,
  onInteractionKeyDown,
  onLidToggle,
}: IStageProps): ReactElement | null => {
  if (status === 'failed') return null

  const isReady = status === 'ready'

  const interactionTabIndex = isReady && isManualControlEnabled ? 0 : -1

  return (
    <>
      <Fade in={isReady} timeout={DURATION.short} onEntered={onSceneEntered}>
        <canvas ref={canvasRef} className="Laptop-Canvas" aria-hidden="true" />
      </Fade>
      <div
        ref={interactionRef}
        className="Laptop-Interaction"
        tabIndex={interactionTabIndex}
        role="group"
        aria-label={t('home.laptop.label')}
        aria-hidden={!isReady}
        onKeyDown={onInteractionKeyDown}
      />
      {isReady && (
        <div className="Laptop-Frame" aria-hidden="true">
          {frameCorners.map(corner => (
            <FrameCorner key={corner} className="Laptop-FrameCorner" />
          ))}
        </div>
      )}
      <button
        ref={lidHotspotRef}
        className="Laptop-LidHotspot"
        type="button"
        hidden={!isReady}
        aria-label={t(isLidOpen ? 'home.laptop.close' : 'home.laptop.open')}
        aria-hidden={!isManualControlEnabled}
        tabIndex={interactionTabIndex}
        onClick={onLidToggle}
      >
        <span className="Laptop-LidHotspotMarker" />
      </button>
    </>
  )
}

const frameCorners = [0, 1, 2, 3]
