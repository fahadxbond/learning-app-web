import { useNotificationStore } from '../store/notificationStore'
import './NotificationContainer.css'

const ICONS = { success: '✓', error: '✕', info: 'i', warning: '!' }

// Put this in the app ONCE (see App.tsx). It shows every notification.
function NotificationContainer() {
  const notifications = useNotificationStore((s) => s.notifications)
  const dismiss = useNotificationStore((s) => s.dismiss)

  return (
    <div className="notifications" aria-live="polite">
      {notifications.map((n) => (
        <div key={n.id} className={`notification notification--${n.type}`} role="status">
          <span className="notification__icon">{ICONS[n.type]}</span>
          <span className="notification__message">{n.message}</span>
          <button
            className="notification__close"
            onClick={() => dismiss(n.id)}
            aria-label="Close notification"
          >
            ×
          </button>
        </div>
      ))}
    </div>
  )
}

export default NotificationContainer
