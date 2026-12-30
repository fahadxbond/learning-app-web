import type { ReactNode } from 'react'
import { SideMenu } from '../components/SideMenu'

interface RootLayoutProps {
  children: ReactNode
  nav?: ReactNode
}

function RootLayout({ children, nav }: RootLayoutProps) {
  return (
    <div className="app-shell">
      <SideMenu />
      <div className="root-layout">
        <header className="root-layout__header">
          <h1>Learning App</h1>
        </header>
        {nav && <div className="root-layout__nav">{nav}</div>}
        <main>{children}</main>
      </div>
    </div>
  )
}

export default RootLayout
