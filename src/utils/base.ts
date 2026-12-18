import {MY_NAME, CONTACT_LINK} from '#data/common'
import {DURATION} from '#styles/tokens'

export const handleAppLoaded = () => {
  const preloader = document.getElementById('preloader')
  // keep the document as the scroll container for sticky sections
  document.body.style.overflow = 'visible'
  if (!preloader) return
  preloader.classList.remove('Preloader_show')
  setTimeout(() => preloader.remove(), DURATION.medium)
}

export const logConsoleWelcomeMessage = () => {
  const consoleTextStyle = 'font-size: 16px;'
  const consoleBoldTextStyle = `${consoleTextStyle} font-weight: bold;`
  console.log(
    `%cHi there! 👋\nI'm %c${MY_NAME}%c, a %cLead Frontend Engineer%c 👨‍💻 | %cYouTuber%c 📹\nDetails about this project ${CONTACT_LINK.gitHub.href}/michaelany#portfolio-project 🚀\nMy YouTube channel ${CONTACT_LINK.youTube.href} 📺`,
    consoleTextStyle,
    consoleBoldTextStyle,
    consoleTextStyle,
    consoleBoldTextStyle,
    consoleTextStyle,
    consoleBoldTextStyle,
    consoleTextStyle
  )
}
