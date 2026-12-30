import { useRef } from 'react'
import { Link, useLocation } from 'react-router'
import './SideMenu.css'

const MENU_ITEMS = [
  { to: '/', label: 'Activities' },
  { to: '/users', label: 'Users' },
  { to: '/settings', label: 'Settings' },
]

// The upload page ("/") and every activity page ("/activity/...") belong to Activities.
function isCurrent(to: string, pathname: string) {
  if (to === '/') return pathname === '/' || pathname.startsWith('/activity/')
  return pathname === to || pathname.startsWith(`${to}/`)
}

function MenuLinks({ onNavigate }: { onNavigate?: () => void }) {
  const { pathname } = useLocation()

  return (
    <nav className="side-menu__links" aria-label="Main menu">
      {MENU_ITEMS.map(({ to, label }) => (
        <Link
          key={to}
          to={to}
          className="side-menu__link"
          aria-current={isCurrent(to, pathname) ? 'page' : undefined}
          onClick={onNavigate}
        >
          {label}
        </Link>
      ))}
    </nav>
  )
}

// Wide screens show the menu on the left. Small screens show a menu button that opens it.
function SideMenu() {
  const drawerRef = useRef<HTMLDialogElement>(null)
  const closeDrawer = () => drawerRef.current?.close()

  return (
    <>
      <div className="side-menu">
        <MenuLinks />
      </div>

      <button
        type="button"
        className="side-menu__icon-button side-menu__open"
        aria-label="Open menu"
        onClick={() => drawerRef.current?.showModal()}
      >
        <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24">
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      </button>

      <dialog
        ref={drawerRef}
        className="side-menu__drawer"
        aria-label="Menu"
        // A click on the dialog element itself is a click on the dark area outside the panel.
        onClick={(e) => e.target === e.currentTarget && closeDrawer()}
      >
        <div className="side-menu__panel">
          <button
            type="button"
            className="side-menu__icon-button side-menu__close"
            aria-label="Close menu"
            onClick={closeDrawer}
          >
            <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
          <MenuLinks onNavigate={closeDrawer} />
        </div>
      </dialog>
    </>
  )
}

export default SideMenu
