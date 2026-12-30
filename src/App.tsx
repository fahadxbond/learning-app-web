import { Routes, Route } from 'react-router'
import HomePage from './pages/HomePage'
import ActivityPage from './pages/ActivityPage'
import UsersPage from './pages/UsersPage'
import SettingsPage from './pages/SettingsPage'
import { NotificationContainer } from './features/notifications'
import './App.css'

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/activity/:activityType" element={<ActivityPage />} />
        <Route path="/users" element={<UsersPage />} />
        <Route path="/settings" element={<SettingsPage />} />
      </Routes>
      <NotificationContainer />
    </>
  )
}

export default App