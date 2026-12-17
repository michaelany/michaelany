import {createRoot} from 'react-dom/client'
import {BrowserRouter as Router} from 'react-router-dom'
import {
  createTheme,
  ThemeProvider,
  StyledEngineProvider,
} from '@mui/material/styles'
import {CssBaseline} from '@mui/material'

import '#styles/index.scss'
import '#utils/i18n'
import App from '#components/App'
import StoreProvider from '#components/base/StoreProvider'
import ScrollToTop from '#components/base/ScrollToTop'
import {logConsoleWelcomeMessage} from '#utils/base'
import {ROOT} from '#utils/constants'
import THEME from '#styles/theme'

createRoot(ROOT).render(
  <StyledEngineProvider injectFirst>
    <ThemeProvider noSsr theme={createTheme(THEME)}>
      <Router>
        <CssBaseline enableColorScheme />
        <ScrollToTop />
        <StoreProvider>
          <App />
        </StoreProvider>
      </Router>
    </ThemeProvider>
  </StyledEngineProvider>
)

logConsoleWelcomeMessage()
