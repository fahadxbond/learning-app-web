import { useParams, useNavigate, Navigate } from 'react-router'
import { useFileUploadStore } from '../features/file-upload'
import ActivityContent from '../features/activities/ActivityContent'
import { Button } from '../components/Button'
import RootLayout from '../layouts/RootLayout'
import type { ActivityType } from '../features/activities/types'

function ActivityPage() {
  const { activityType } = useParams<{ activityType: ActivityType }>()
  const navigate = useNavigate()
  const extractedText = useFileUploadStore((s) => s.extractedText)

  if (!extractedText || !activityType) {
    return <Navigate to="/activities" replace />
  }

  return (
    <RootLayout>
      <div className="activity-page">
        <Button variant="secondary" onClick={() => navigate('/activities')}>
          ← Back to chapter
        </Button>
        <ActivityContent selectedActivity={activityType} extractedText={extractedText} />
      </div>
    </RootLayout>
  )
}

export default ActivityPage