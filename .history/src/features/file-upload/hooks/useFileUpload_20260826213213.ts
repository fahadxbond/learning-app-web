import { useState } from 'react'
import { validateFile } from '../services/fileValidation'
import { extractTextFromFile } from '../services/uploadApi'
import type { UploadedFileInfo } from '../types'

export function useFileUpload() {
  const [fileInfo, setFileInfo] = useState<UploadedFileInfo | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [extractedText, setExtractedText] = useState<string | null>(null)
  const [isExtracting, setIsExtracting] = useState(false)

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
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

    setExtractedText(null)
    setIsExtracting(true)
    try {
      const text = await extractTextFromFile(file)
      setExtractedText(text)
    } catch (err) {
      console.error(err)
      setError('Could not extract text from this file.')
    }finally {
      setIsExtracting(false)
    }
  }

  const clearFile = () => {
    setFileInfo(null)
    setError(null)
    setExtractedText(null)
  }

  const handleTextChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
  setExtractedText(event.target.value)
}

  return { fileInfo, error, extractedText, isExtracting, handleFileChange,handleTextChange, clearFile }
}