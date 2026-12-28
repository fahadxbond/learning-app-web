import { useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { validateFile } from '../services/fileValidation'
import { extractTextFromFile } from '../services/uploadApi'
import { useFileUploadStore } from '../store/fileUploadStore'

export function useFileUpload() {
  // 1. Shared data → from the Zustand store (each line picks one piece)
  const fileInfo = useFileUploadStore((s) => s.fileInfo)
  const extractedText = useFileUploadStore((s) => s.extractedText)
  const setFileInfo = useFileUploadStore((s) => s.setFileInfo)
  const setExtractedText = useFileUploadStore((s) => s.setExtractedText)
  const clearStore = useFileUploadStore((s) => s.clearFile)

  // 2. Validation message → only this screen needs it, so plain useState
  const [validationError, setValidationError] = useState<string | null>(null)

  // 3. The backend call → TanStack Query
  const extractMutation = useMutation({
    mutationFn: extractTextFromFile,
    onError: (err) => console.error(err),
  })

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    const validationMessage = validateFile(file)
    if (validationMessage) {
      setValidationError(validationMessage)
      setFileInfo(null)
      return
    }

    setValidationError(null)
    setFileInfo({
      file,
      name: file.name,
      sizeKB: Number((file.size / 1024).toFixed(2)),
      type: file.type,
    })

    setExtractedText(null)
    extractMutation.mutate(file, {
      onSuccess: (text) => setExtractedText(text),   // put the result in the store
    })
  }

  const handleTextChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    setExtractedText(event.target.value)
  }

  const clearFile = () => {
    clearStore()
    setValidationError(null)
    extractMutation.reset()
  }

  const error =
    validationError ?? (extractMutation.isError ? 'Could not extract text from this file.' : null)

  return {
    fileInfo,
    error,
    extractedText,
    isExtracting: extractMutation.isPending,
    handleFileChange,
    handleTextChange,
    clearFile,
  }
}