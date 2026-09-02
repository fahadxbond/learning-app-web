import { API_BASE_URL } from '../../../config'

// This will send the file to the Python backend once it exists.
// Not wired up yet — just the shape we'll fill in later.
export async function uploadChapterFile(file: File): Promise<void> {
  const formData = new FormData()
  formData.append('file', file)

  const response = await fetch(`${API_BASE_URL}/upload`, {
    method: 'POST',
    body: formData,
  })

  if (!response.ok) {
    throw new Error('Upload failed')
  }
}
