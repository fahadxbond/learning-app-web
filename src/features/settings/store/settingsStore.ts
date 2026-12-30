import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

interface SettingsState {
  // data
  soundEnabled: boolean
  // actions
  setSoundEnabled: (soundEnabled: boolean) => void
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      soundEnabled: true,
      setSoundEnabled: (soundEnabled) => set({ soundEnabled }),
    }),
    {
      name: 'settings',                                   // key name in localStorage
      storage: createJSONStorage(() => localStorage),     // kept even after the browser is closed
    },
  ),
)
