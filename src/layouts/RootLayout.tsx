import { Outlet } from 'react-router'
import Sidebar from './Sidebar'

// Used as a layout route in App.tsx: every route inside it gets the sidebar and header.
// <Outlet /> is where React Router puts the current page.
function RootLayout() {
  return (
    <div className="app-shell">
      <Sidebar />
      <div className="root-layout">
        <header className="root-layout__header">
          <h1>Learning App</h1>
        </header>
        <main>
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default RootLayout
