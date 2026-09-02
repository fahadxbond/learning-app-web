import { FileUploadForm } from '../features/file-upload'
import RootLayout from '../layouts/RootLayout'

function HomePage() {
  return (
    <RootLayout>
      <p>Upload a chapter to get started with your activities.</p>
      <FileUploadForm />
    </RootLayout>
  )
}

export default HomePage
