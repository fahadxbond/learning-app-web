import { ALLOWED_FILE_TYPES, MAX_FILE_SIZE_MB } from '../../../config'

export function validateFile(file: File): string | null {
  if (!ALLOWED_FILE_TYPES.includes(file.type)) {
    return 'Please upload a PDF or image file (PNG/JPG).'
  }

  const sizeMB = file.size / (1024 * 1024)
  if (sizeMB > MAX_FILE_SIZE_MB) {
    return `File is too large. Max size is ${MAX_FILE_SIZE_MB}MB.`
  }

  return null // no error
}
