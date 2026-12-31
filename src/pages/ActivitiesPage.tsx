import { FileUploadForm, useFileUpload } from '../features/file-upload'
import ActivityDropdown from '../features/activities/ActivityDropdown'

function ActivitiesPage() {
  const fileUpload = useFileUpload()

  return (
    <>
      {/* The dropdown belongs to this page, so the page shows it itself.
          It is always visible; ActivityDropdown warns if there is no text yet. */}
      <nav className="root-layout__nav">
        <ActivityDropdown />
      </nav>
      <p>Upload a chapter to get started with your activities.</p>
      <FileUploadForm {...fileUpload} />
    </>
  )
}

export default ActivitiesPage
