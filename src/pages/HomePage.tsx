import { useFileUploadContext } from '../providers/FileUploadProvider'
import { FileUploadForm } from '../features/file-upload'
import ActivityDropdown from '../features/activities/ActivityDropdown'
import RootLayout from '../layouts/RootLayout'

function HomePage() {
  const fileUpload = useFileUploadContext()

  return (
    <RootLayout
      nav={fileUpload.extractedText && <ActivityDropdown />}
    >
      <p>Upload a chapter to get started with your activities.</p>
      <FileUploadForm {...fileUpload} />
    </RootLayout>
  )
}

export default HomePage