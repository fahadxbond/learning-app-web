import { Routes, Route } from 'react-router'
import HomePage from './pages/HomePage'
import ActivityPage from './pages/ActivityPage'
import { NotificationContainer } from './features/notifications'
import './App.css'

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/activity/:activityType" element={<ActivityPage />} />
      </Routes>
      <NotificationContainer />
    </>
  )
}

export default App