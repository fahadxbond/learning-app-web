import type { ReactNode } from 'react'

interface RootLayoutProps {
  children: ReactNode
}

function RootLayout({ children }: RootLayoutProps) {
  return (
    <div className="root-layout">
      <header className="root-layout__header">
        <h1>Learning App</h1>
      </header>
      <main>{children}</main>
    </div>
  )
}

export default RootLayout
