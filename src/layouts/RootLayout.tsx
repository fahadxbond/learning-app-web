import type { ReactNode } from 'react'

interface RootLayoutProps {
  children: ReactNode
  nav?: ReactNode
}

function RootLayout({ children, nav }: RootLayoutProps) {
  return (
    <div className="root-layout">
      <header className="root-layout__header">
        <h1>Learning App</h1>
      </header>
      {nav && <nav className="root-layout__nav">{nav}</nav>}
      <main>{children}</main>
    </div>
  )
}

export default RootLayout