import {memo, type ReactElement} from 'react'

import './Sidebar.scss'
import {Logo, Navigation} from '#components/common'

const Sidebar = memo((): ReactElement => (
  <aside className="Sidebar">
    <Logo />
    <Navigation />
  </aside>
))

export default Sidebar
