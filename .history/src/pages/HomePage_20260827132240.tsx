import { useState } from 'react'
import { FileUploadForm, useFileUpload } from '../features/file-upload'
import ActivitySelector from '../features/activities/ActivitySelector'
import RootLayout from '../layouts/RootLayout'
import type { ActivityType } from '../features/activities/types'

function HomePage() {
  const fileUpload = useFileUpload()
  const [selectedActivity, setSelectedActivity] = useState<ActivityType | null>(null)

  return (
    <RootLayout>
      <p>Upload a chapter to get started with your activities.</p>
      <FileUploadForm {...fileUpload} />

      {fileUpload.extractedText && (
        <ActivitySelector
          extractedText={fileUpload.extractedText}
          selectedActivity={selectedActivity}
          onSelectActivity={setSelectedActivity}
        />
      )}
    </RootLayout>
  )
}

export default HomePage