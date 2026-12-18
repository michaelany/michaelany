import type {ThemeOptions, Shadows} from '@mui/material'
import type {
  ColorSystemOptions,
  SimplePaletteColorOptions,
} from '@mui/material/styles'

import type {TColor} from '#utils/types'
import COLOR from './colors'
import {
  BORDER_RADIUS,
  BREAKPOINT,
  DURATION,
  EASING,
  FONT_SIZE,
  HTML_FONT_SIZE,
  SIDEBAR_WIDTH,
  toRem,
} from './tokens'

declare module '@mui/material/styles' {
  interface ThemeOptions {
    duration?: Record<string, string>
    easing?: typeof EASING
    fontSize?: typeof fontSize
    sidebarWidth?: string
  }

  interface TypeText {
    tertiary: string
  }

  interface PaletteOptions extends Partial<
    Record<TColor, SimplePaletteColorOptions>
  > {
    border?: typeof COLOR.palette.light.border
    section?: typeof COLOR.palette.light.section
  }
}

const toResponsiveRem = (basePx: number, compactPx: number): string =>
  `calc(${toRem(basePx)} + ${toRem(compactPx - basePx)} * var(--font-size-compact))`

const fontSize = {
  small: toRem(FONT_SIZE.small),
  body: toResponsiveRem(FONT_SIZE.base, FONT_SIZE.small),
  medium: toResponsiveRem(21, 18),
  large: toResponsiveRem(22, 20),
}

const borderRadius = toRem(BORDER_RADIUS)

const strongBorder = 'var(--mui-palette-border-strong)'
const sliderHalo = 'rgb(var(--mui-palette-text-primaryChannel) / 0.12)'

const fabSize = toRem(56)
const fabCompactSize = toRem(48)
const smallIconSize = toRem(24)
const mediumIconSize = toRem(32)
const buttonIconStyles = {
  width: '1em',
  height: '1em',
  flexShrink: 0,
  fontSize: smallIconSize,
}
const compactFabStyles = {
  width: fabCompactSize,
  height: fabCompactSize,
  '& > svg': {fontSize: smallIconSize},
}

const subtleControlBackground =
  'rgb(var(--mui-palette-text-primaryChannel) / 0.04)'

const getPalette = (
  palette: typeof COLOR.palette.light
): NonNullable<ColorSystemOptions['palette']> => ({
  ...palette,
  primary: {...palette.blue, contrastText: palette.section.contrastText},
  secondary: {...palette.green, contrastText: palette.section.contrastText},
  Chip: {defaultBorder: strongBorder},
  StepConnector: {border: strongBorder},
  StepContent: {border: strongBorder},
})

const THEME: ThemeOptions = {
  fontSize,
  cssVariables: {colorSchemeSelector: 'class'},
  spacing: toRem(8),
  sidebarWidth: toRem(SIDEBAR_WIDTH),
  duration: Object.fromEntries(
    Object.entries(DURATION).map(([name, value]) => [name, `${value}ms`])
  ),
  easing: EASING,
  typography: {
    htmlFontSize: HTML_FONT_SIZE,
    fontFamily: '"Any Sans", sans-serif',
    fontSize: FONT_SIZE.base,
    body1: {
      fontSize: 'var(--mui-fontSize-body)',
      lineHeight: 1.5,
    },
    body2: {
      fontSize: 'var(--mui-fontSize-body)',
      lineHeight: 1.5,
    },
    button: {
      letterSpacing: toRem(1),
      fontWeight: 'bold',
      textTransform: 'none',
    },
  },
  breakpoints: {
    unit: 'rem',
    step: 5 / HTML_FONT_SIZE,
    values: {
      xs: 0,
      sm: (BREAKPOINT.xs + 1) / HTML_FONT_SIZE,
      md: (BREAKPOINT.sm + 1) / HTML_FONT_SIZE,
      lg: (BREAKPOINT.md + 1) / HTML_FONT_SIZE,
      xl: (BREAKPOINT.lg + 1) / HTML_FONT_SIZE,
    },
  },
  colorSchemes: {
    light: {palette: getPalette(COLOR.palette.light)},
    dark: {palette: getPalette(COLOR.palette.dark)},
  },
  transitions: {
    easing: {
      easeInOut: EASING.inOut,
      easeOut: EASING.out,
    },
    duration: {
      shortest: DURATION.shortest,
      shorter: DURATION.shorter,
      short: DURATION.short,
      standard: DURATION.standard,
    },
  },
  shadows: Array(25).fill('none') as Shadows,
  shape: {
    borderRadius,
  },
  components: {
    MuiPaper: {
      defaultProps: {elevation: 0},
    },
    MuiSvgIcon: {
      styleOverrides: {
        fontSizeSmall: {fontSize: smallIconSize},
        fontSizeMedium: {fontSize: mediumIconSize},
      },
    },
    MuiButton: {
      styleOverrides: {
        root: ({theme}) => ({
          minWidth: `min(${toRem(64)}, 100%)`,
          maxWidth: '100%',
          paddingBlock: theme.spacing(1),
          paddingInline: `min(${theme.spacing(3)}, 8vw)`,
          overflowWrap: 'anywhere',
          lineHeight: 1.5,
          '.MuiButton-icon > svg': buttonIconStyles,
          variants: [
            {
              props: {size: 'medium'},
              style: {minHeight: toRem(48)},
            },
            {
              props: {size: 'large'},
              style: {
                minHeight: toRem(64),
                paddingBlock: theme.spacing(1.5),
                fontSize: 'var(--mui-fontSize-large)',
                '.MuiButton-icon > svg': {fontSize: mediumIconSize},
              },
            },
          ],
        }),
        startIcon: ({theme}) => ({
          marginRight: theme.spacing(1),
        }),
        endIcon: ({theme}) => ({
          marginLeft: theme.spacing(1),
        }),
      },
    },
    MuiFab: {
      styleOverrides: {
        root: {
          width: fabSize,
          height: fabSize,
          minHeight: toRem(36),
          '& > svg': {...buttonIconStyles, fontSize: mediumIconSize},
          '&.MuiFab-sizeMedium': compactFabStyles,
          '&.Mui-disabled': {
            color: 'rgb(var(--mui-palette-text-primaryChannel) / 0.3)',
            backgroundColor: subtleControlBackground,
          },
          [`@media (width <= ${toRem(BREAKPOINT.sm)}), (${toRem(BREAKPOINT.md)} < width <= ${toRem(BREAKPOINT.lg)})`]:
            compactFabStyles,
        },
      },
    },
    MuiTooltip: {
      defaultProps: {
        disableInteractive: true,
        enterDelay: DURATION.standard,
      },
      styleOverrides: {
        tooltip: ({theme}) => ({
          maxWidth: 'min(18.75rem, 90vw)',
          fontSize: 'var(--mui-fontSize-small)',
          fontWeight: 'normal',
          color: 'var(--mui-palette-text-primary)',
          backgroundColor: 'var(--mui-palette-background-paper)',
          border: 'var(--popup-border)',
          padding: theme.spacing(1, 1.5),
        }),
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          color: 'var(--mui-palette-text-secondary)',
          '@media (hover: hover)': {
            '&:hover': {
              backgroundColor: subtleControlBackground,
            },
          },
          '@media (hover: none)': {
            '&:active': {
              backgroundColor: subtleControlBackground,
            },
          },
        },
        sizeLarge: {
          padding: toRem(12),
        },
      },
      defaultProps: {
        size: 'large',
      },
    },
    MuiSlider: {
      styleOverrides: {
        root: {
          minWidth: 0,
          color: 'inherit',
          height: toRem(4),
        },
        rail: {
          backgroundColor: strongBorder,
          opacity: 1,
        },
        track: {
          boxSizing: 'border-box',
        },
        thumb: {
          width: toRem(16),
          height: toRem(16),
          '@media (hover: hover)': {
            '&:hover': {
              boxShadow: `0 0 0 0.5rem ${sliderHalo}`,
            },
          },
          '@media (hover: none)': {
            '&:active': {
              boxShadow: `0 0 0 0.5rem ${sliderHalo}`,
            },
          },
          '&.Mui-focusVisible': {
            boxShadow: `0 0 0 0.5rem ${sliderHalo}`,
          },
          '&.Mui-active': {
            boxShadow: `0 0 0 0.875rem ${sliderHalo}`,
          },
        },
      },
    },
    MuiStep: {
      styleOverrides: {
        root: {
          ':first-of-type > .MuiStepLabel-root': {
            paddingTop: 0,
          },
          ':last-of-type > .MuiStepLabel-root': {
            paddingBottom: 0,
          },
        },
      },
    },
    MuiStepIcon: {
      styleOverrides: {
        root: {
          color: 'var(--mui-palette-neutral-main)',
          '&.Mui-completed': {
            color: 'var(--mui-palette-grass-main)',
          },
        },
        text: {
          fontWeight: 'bold',
        },
      },
    },
    MuiStack: {
      defaultProps: {
        direction: 'row',
        spacing: 1,
        useFlexGap: true,
      },
      styleOverrides: {
        root: {
          alignItems: 'center',
          flexWrap: 'wrap',
        },
      },
    },
    MuiChip: {
      defaultProps: {
        variant: 'outlined',
      },
      styleOverrides: {
        root: {
          fontSize: 'var(--mui-fontSize-small)',
          fontWeight: 'normal',
        },
        sizeMedium: ({theme}) => ({
          minHeight: '2rem',
          height: 'auto',
          paddingBlock: '0.1875rem',
          borderRadius: '1rem',
          '.MuiChip-avatar, .MuiChip-icon': {
            marginLeft: toRem(5),
            marginRight: toRem(-6),
            flexShrink: 0,
          },
          '.MuiChip-avatar': {
            width: theme.spacing(3),
            height: theme.spacing(3),
          },
          '.MuiChip-label': {
            paddingInline: theme.spacing(1.5),
            whiteSpace: 'normal',
            overflowWrap: 'anywhere',
          },
          '&.MuiChip-outlined': {
            '.MuiChip-avatar, .MuiChip-icon': {
              marginLeft: theme.spacing(0.5),
            },
            '.MuiChip-label': {
              paddingInline: toRem(11),
            },
          },
        }),
        avatar: ({theme}) => ({
          padding: theme.spacing(0.5),
          '.MuiAvatar-img': {
            objectFit: 'contain',
          },
        }),
        icon: {
          fontSize: '1.5em',
        },
      },
    },
    MuiAccordion: {
      defaultProps: {
        slotProps: {transition: {unmountOnExit: true}},
      },
      styleOverrides: {
        root: {
          '&::before': {
            backgroundColor: 'var(--mui-palette-border-onPaper)',
          },
          '&.Mui-expanded + .MuiAccordion-root::before': {
            opacity: 0,
          },
        },
      },
    },
    MuiAccordionSummary: {
      styleOverrides: {
        expandIconWrapper: {
          color: 'var(--mui-palette-text-secondary)',
        },
        root: {
          minHeight: toRem(48),
          variants: [
            {
              props: {disableGutters: false},
              style: {'&.Mui-expanded': {minHeight: toRem(64)}},
            },
          ],
        },
        content: {
          marginBlock: toRem(12),
          variants: [
            {
              props: {disableGutters: false},
              style: {'&.Mui-expanded': {marginBlock: toRem(20)}},
            },
          ],
        },
      },
    },
    MuiDrawer: {
      defaultProps: {disablePortal: true, elevation: 0},
      styleOverrides: {
        paper: {
          overflow: 'visible',
        },
      },
    },
    MuiDialog: {
      defaultProps: {
        scroll: 'body',
        slotProps: {paper: {elevation: 0}},
      },
      styleOverrides: {
        paper: {border: 'var(--popup-border)'},
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          backgroundColor: 'var(--mui-palette-background-paper)',
          borderRadius,
        },
      },
    },
    MuiFilledInput: {
      styleOverrides: {
        root: {
          backgroundColor: 'transparent',
          borderRadius,
          '&.Mui-error': {
            backgroundColor: 'rgb(var(--mui-palette-error-mainChannel) / 0.1)',
            '.MuiSvgIcon-root': {
              color: 'var(--mui-palette-error-main)',
            },
          },
          '&.Mui-focused:not(.Mui-error)': {
            backgroundColor: 'transparent',
          },
          '.MuiSvgIcon-root': {
            transition: `color ${DURATION.short}ms ${EASING.out}`,
          },
          '@media (hover: hover)': {
            '&:hover:not(.Mui-error)': {
              backgroundColor: 'transparent',
            },
          },
          '@media (hover: none)': {
            '&:active:not(.Mui-error)': {
              backgroundColor: 'transparent',
            },
          },
        },
      },
    },
    MuiFormLabel: {
      styleOverrides: {
        root: {
          '&.Mui-focused:not(.Mui-error)': {
            color: 'rgb(var(--accent-green-ink-channel))',
          },
        },
      },
    },
    MuiInputAdornment: {
      styleOverrides: {
        root: {
          color: 'var(--mui-palette-neutral-main)',
        },
      },
    },
    MuiTabs: {
      defaultProps: {
        scrollButtons: false,
        textColor: 'inherit',
        variant: 'scrollable',
      },
      styleOverrides: {
        root: {
          minHeight: 0,
        },
      },
    },
    MuiTab: {
      styleOverrides: {
        root: {
          minWidth: 0,
          maxWidth: 'min(22.5rem, 80vw)',
          minHeight: 0,
          padding: 0,
        },
      },
    },
    MuiCircularProgress: {
      defaultProps: {thickness: 3},
    },
    MuiSnackbar: {
      defaultProps: {
        slotProps: {content: {elevation: 0}},
        anchorOrigin: {
          vertical: 'bottom',
          horizontal: 'left',
        },
        autoHideDuration: DURATION.lingering,
      },
    },
    MuiSnackbarContent: {
      styleOverrides: {
        root: {
          backgroundColor: 'var(--mui-palette-error-main)',
          color: 'var(--mui-palette-error-contrastText)',
        },
      },
    },
    MuiAccordionDetails: {
      styleOverrides: {
        root: {
          paddingTop: 0,
        },
      },
    },
    MuiLink: {
      styleOverrides: {
        button: {
          display: 'inline',
          verticalAlign: 'inherit',
        },
      },
    },
    MuiBackdrop: {
      styleOverrides: {
        root: {
          backdropFilter: 'blur(0.25rem)',
        },
      },
    },
  },
}

export default THEME
