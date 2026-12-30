import { create } from 'zustand'
import type { Notification, NotificationType, NotifyOptions } from '../types'
import { playBeep } from '../services/sound'
import { useSettingsStore } from '../../settings'

interface NotificationState {
  notifications: Notification[]
  show: (type: NotificationType, message: string, options?: NotifyOptions) => void
  dismiss: (id: number) => void
}

let nextId = 1

export const useNotificationStore = create<NotificationState>()((set, get) => ({
  notifications: [],

  show: (type, message, { duration = 3000, sound = true } = {}) => {
    const id = nextId++
    set((state) => ({ notifications: [...state.notifications, { id, type, message }] }))
    // beep only if this call wants sound AND the user hasn't turned sound off in Settings
    if (sound && useSettingsStore.getState().soundEnabled) playBeep(type)
    if (duration > 0) setTimeout(() => get().dismiss(id), duration)
  },

  dismiss: (id) =>
    set((state) => ({ notifications: state.notifications.filter((n) => n.id !== id) })),
}))

// Short helpers you can call from anywhere, inside or outside a component:
//   notify.success('Correct answer!')
//   notify.error('Upload failed', { sound: false })
const show = (type: NotificationType) => (message: string, options?: NotifyOptions) =>
  useNotificationStore.getState().show(type, message, options)

export const notify = {
  success: show('success'),
  error: show('error'),
  info: show('info'),
  warning: show('warning'),
}
