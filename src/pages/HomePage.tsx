import { useState } from 'react'
import { FileUploadForm, useFileUpload } from '../features/file-upload'
import ActivityDropdown from '../features/activities/ActivityDropdown'
import ActivityContent from '../features/activities/ActivityContent'
import RootLayout from '../layouts/RootLayout'
import type { ActivityType } from '../features/activities/types'

function HomePage() {
  const fileUpload = useFileUpload()
  const [selectedActivity, setSelectedActivity] = useState<ActivityType | null>(null)

  return (
    <RootLayout
      nav={
        fileUpload.extractedText && (
          <ActivityDropdown
            selectedActivity={selectedActivity}
            onSelectActivity={setSelectedActivity}
          />
        )
      }
    >
      <p>Upload a chapter to get started with your activities.</p>
      <FileUploadForm {...fileUpload} />

      {fileUpload.extractedText && (
        <ActivityContent
          selectedActivity={selectedActivity}
          extractedText={fileUpload.extractedText}
        />
      )}
    </RootLayout>
  )
}

export default HomePage