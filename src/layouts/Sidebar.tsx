import { NavLink } from 'react-router'
import './Sidebar.css'

type MenuItem = {
  to: string
  label: string
  children?: { to: string; label: string }[]   // shown indented under the item
}

// To add a menu item later, add one line here.
// Under Learning, "General" is the default section (the maths tutor for now).
// Later, subjects an admin adds in Settings will come from the backend and appear here too.
const MENU_ITEMS: MenuItem[] = [
  { to: '/activities', label: 'Activities' },
  {
    to: '/learning',
    label: 'Learning',
    children: [{ to: '/learning/maths', label: 'General' }],
  },
  { to: '/users', label: 'Users' },
  { to: '/settings', label: 'Settings' },
]

function Sidebar() {
  return (
    <aside className="sidebar">
      <nav>
        <ul className="sidebar__list">
          {MENU_ITEMS.map((item) => (
            <li key={item.to}>
              {item.children ? (
                <>
                  {/* A group: light grey while you're inside it; the page you're on is the child below */}
                  <NavLink
                    to={item.to}
                    className={({ isActive }) =>
                      isActive ? 'sidebar__link sidebar__link--group-open' : 'sidebar__link'
                    }
                  >
                    {item.label}
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </NavLink>
                  <ul className="sidebar__list sidebar__sublist">
                    {item.children.map((child) => (
                      <li key={child.to}>
                        <NavLink
                          to={child.to}
                          className={({ isActive }) =>
                            isActive ? 'sidebar__link sidebar__link--active' : 'sidebar__link'
                          }
                        >
                          {child.label}
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                // NavLink adds "active" styling automatically when the URL starts with item.to
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    isActive ? 'sidebar__link sidebar__link--active' : 'sidebar__link'
                  }
                >
                  {item.label}
                </NavLink>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  )
}

export default Sidebar
