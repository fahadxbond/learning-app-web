import { API_BASE_URL } from '../../../config'

export async function extractTextFromFile(file: File): Promise<string> {
  const formData = new FormData()
  formData.append('file', file)

  const response = await fetch(`${API_BASE_URL}/extract-text`, {
    method: 'POST',
    body: formData,
  })

  if (!response.ok) {
    throw new Error('Text extraction failed')
  }

  const data = await response.json()
  return data.text
}
