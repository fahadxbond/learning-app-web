import { useState } from 'react'
import { validateFile } from '../services/fileValidation'
import type { UploadedFileInfo } from '../types'

export function useFileUpload() {
  const [fileInfo, setFileInfo] = useState<UploadedFileInfo | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    const validationError = validateFile(file)
    if (validationError) {
      setError(validationError)
      setFileInfo(null)
      return
    }

    setError(null)
    setFileInfo({
      file,
      name: file.name,
      sizeKB: Number((file.size / 1024).toFixed(2)),
      type: file.type,
    })
  }

  const clearFile = () => {
    setFileInfo(null)
    setError(null)
  }

  return { fileInfo, error, handleFileChange, clearFile }
}
