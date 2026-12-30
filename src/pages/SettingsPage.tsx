import RootLayout from '../layouts/RootLayout'
import { Button } from '../components/Button'
import { useSettingsStore } from '../features/settings'
import { notify } from '../features/notifications'
import './SettingsPage.css'

function SettingsPage() {
  const soundEnabled = useSettingsStore((s) => s.soundEnabled)
  const setSoundEnabled = useSettingsStore((s) => s.setSoundEnabled)

  return (
    <RootLayout>
      <h2 className="page-title">Settings</h2>

      <section className="settings__row">
        <div>
          <strong>Notification sound</strong>
          <p className="settings__hint">Play a beep when a notification appears (correct/wrong answers).</p>
        </div>

        <label className="switch">
          <input
            type="checkbox"
            checked={soundEnabled}
            onChange={(e) => setSoundEnabled(e.target.checked)}
          />
          <span className="switch__slider" aria-hidden="true" />
          <span className="switch__text">{soundEnabled ? 'On' : 'Off'}</span>
        </label>
      </section>

      <Button variant="secondary" onClick={() => notify.success('This is a test notification')}>
        Test notification
      </Button>
    </RootLayout>
  )
}

export default SettingsPage
