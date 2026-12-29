export type NotificationType = 'success' | 'error' | 'info' | 'warning'

export interface Notification {
  id: number
  type: NotificationType
  message: string
}

export interface NotifyOptions {
  duration?: number   // ms before it disappears; 0 = stay until closed. Default 3000
  sound?: boolean     // play a beep. Default true
}
