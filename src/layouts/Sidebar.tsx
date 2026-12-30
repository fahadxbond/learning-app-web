import { NavLink } from 'react-router'
import './Sidebar.css'

// To add a menu item later, add one line here.
const MENU_ITEMS = [
  { to: '/activities', label: 'Activities' },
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
              {/* NavLink adds "active" styling automatically when the URL starts with item.to */}
              <NavLink
                to={item.to}
                className={({ isActive }) =>
                  isActive ? 'sidebar__link sidebar__link--active' : 'sidebar__link'
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  )
}

export default Sidebar
