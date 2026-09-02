export interface UploadedFileInfo {
  file: File
  name: string
  sizeKB: number
  type: string
}

export interface FileUploadError {
  message: string
}
