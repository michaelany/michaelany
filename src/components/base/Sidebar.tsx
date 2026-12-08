import {memo} from 'react'

import './Sidebar.scss'
import {Logo, Navigation} from '#components/common'

const Sidebar = memo(() => (
  <aside className="Sidebar">
    <Logo />
    <Navigation />
  </aside>
))

export default Sidebar
