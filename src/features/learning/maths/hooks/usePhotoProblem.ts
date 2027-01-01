import { useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { MAX_FILE_SIZE_MB } from '../../../../config'
import { readProblemFromPhoto } from '../services/mathTutorApi'

const PHOTO_TYPES = ['image/png', 'image/jpeg', 'image/jpg']

// Reads the equation from a photo. onRead gets the text so the page can put
// it in the problem box for the student to check.
export function usePhotoProblem(onRead: (problem: string) => void) {
  const [validationError, setValidationError] = useState<string | null>(null)

  const mutation = useMutation({
    mutationFn: readProblemFromPhoto,
    onSuccess: (problem) => onRead(problem),
  })

  const handlePhoto = (event: React.ChangeEvent<HTMLInputElement>) => {
    const photo = event.target.files?.[0]
    event.target.value = ''   // so choosing the same photo again still works
    if (!photo) return

    if (!PHOTO_TYPES.includes(photo.type)) {
      setValidationError('Please choose a photo (PNG or JPG).')
      return
    }
    if (photo.size > MAX_FILE_SIZE_MB * 1024 * 1024) {
      setValidationError(`The photo is too large. Max size is ${MAX_FILE_SIZE_MB}MB.`)
      return
    }
    setValidationError(null)
    mutation.mutate(photo)
  }

  return {
    handlePhoto,
    isReading: mutation.isPending,
    hasRead: mutation.isSuccess,
    error: validationError ?? mutation.error?.message ?? null,
  }
}
