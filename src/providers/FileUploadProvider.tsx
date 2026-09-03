import { createContext, useContext, type ReactNode } from 'react'
import { useFileUpload } from '../features/file-upload'

type FileUploadContextType = ReturnType<typeof useFileUpload>

const FileUploadContext = createContext<FileUploadContextType | null>(null)

export function FileUploadProvider({ children }: { children: ReactNode }) {
  const fileUpload = useFileUpload()
  return (
    <FileUploadContext.Provider value={fileUpload}>
      {children}
    </FileUploadContext.Provider>
  )
}

export function useFileUploadContext() {
  const context = useContext(FileUploadContext)
  if (!context) {
    throw new Error('useFileUploadContext must be used inside FileUploadProvider')
  }
  return context
}