import { Routes, Route, Navigate } from 'react-router'
import ActivitiesPage from './pages/ActivitiesPage'
import UsersPage from './pages/UsersPage'
import SettingsPage from './pages/SettingsPage'
import ActivityPage from './pages/ActivityPage'
import { NotificationContainer } from './features/notifications'
import './App.css'

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Navigate to="/activities" replace />} />
        <Route path="/activities" element={<ActivitiesPage />} />
        <Route path="/activities/:activityType" element={<ActivityPage />} />
        <Route path="/users" element={<UsersPage />} />
        <Route path="/settings" element={<SettingsPage />} />
      </Routes>
      <NotificationContainer />
    </>
  )
}

export default App