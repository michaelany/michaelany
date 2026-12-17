const gray = {
  5: '#f6f7f9',
  10: '#ebecf0',
  15: '#d0d3dc',
  20: '#bcc1cd',
  30: '#99a1b3',
  50: '#5e687e',
  60: '#4e5769',
  70: '#404756',
  80: '#343a46',
  90: '#23272f',
}

const white = '#ffffff'
const brand = '#4bc5ef'

const accent = {
  neutral: '#949494',
  blue: '#5694e3',
  green: '#33adae',
  grass: '#65b165',
  yellow: '#dfaa2d',
  red: '#ea7662',
  violet: '#a97bd7',
}

const tint = {
  neutral: '#e6e6e6',
  blue: '#b6d7fe',
  green: '#abe7e4',
  yellow: '#ffe29c',
  red: '#ffccbe',
}

const palette = {
  light: {
    background: {default: white, paper: gray[5]},
    text: {primary: gray[90], secondary: gray[70], tertiary: gray[50]},
    divider: gray[10],
    border: {onPaper: gray[10], strong: gray[20], focus: gray[50]},
    section: {...accent, contrastText: white},
    error: {main: '#c43736', contrastText: white},
    neutral: {main: accent.neutral, dark: '#808080', light: tint.neutral},
    blue: {main: accent.blue, dark: '#5581bb', light: tint.blue},
    green: {main: accent.green, dark: '#409090', light: tint.green},
    grass: {main: accent.grass, dark: '#5b915b'},
    yellow: {main: accent.yellow, dark: '#a7812e', light: tint.yellow},
    red: {main: accent.red, dark: '#bb6758', light: tint.red},
    violet: {main: accent.violet, dark: '#8f6fb1'},
  },
  dark: {
    background: {default: gray[90], paper: '#2e333e'},
    text: {primary: gray[5], secondary: gray[10], tertiary: gray[30]},
    divider: gray[80],
    border: {onPaper: gray[70], strong: gray[60], focus: gray[30]},
    section: {...accent, contrastText: gray[90]},
    error: {main: '#ff9592', contrastText: gray[90]},
    neutral: {main: '#b4b4b4', dark: '#6d6d6d', light: tint.neutral},
    blue: {main: '#80b7ff', dark: '#315f97', light: tint.blue},
    green: {main: '#2acece', dark: '#156d6d', light: tint.green},
    grass: {main: '#7dd27d', dark: '#396f3a'},
    yellow: {main: '#ffca40', dark: '#826109', light: tint.yellow},
    red: {main: '#ff9986', dark: '#96483b', light: tint.red},
    violet: {main: '#cfa0ff', dark: '#6d4c8d'},
  },
}

const map = {
  light: {water: '#efefef'},
  dark: {park: '#304a44', water: '#193d48'},
}

const COLOR = {white, gray, brand, accent, palette, map}

export default COLOR
