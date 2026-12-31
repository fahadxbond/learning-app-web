import { useParams, useNavigate, Navigate } from 'react-router'
import { useFileUploadStore } from '../features/file-upload'
import ActivityContent from '../features/activities/ActivityContent'
import { Button } from '../components/Button'
import type { ActivityType } from '../features/activities/types'

function ActivityPage() {
  const { activityType } = useParams<{ activityType: ActivityType }>()
  const navigate = useNavigate()
  const extractedText = useFileUploadStore((s) => s.extractedText)
  const hasImage = useFileUploadStore((s) => !!s.fileInfo?.file.type.startsWith('image/'))

  // safety net: someone typed /activities/quiz in the address bar with no text and no image
  if ((!extractedText?.trim() && !hasImage) || !activityType) {
    return <Navigate to="/activities" replace />
  }

  return (
    <div className="activity-page">
      <Button variant="secondary" onClick={() => navigate('/activities')}>
        ← Back to chapter
      </Button>
      <ActivityContent selectedActivity={activityType} extractedText={extractedText ?? ''} />
    </div>
  )
}

export default ActivityPage