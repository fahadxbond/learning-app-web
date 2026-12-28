import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import type { UploadedFileInfo } from '../types'

interface FileUploadState {
  // data
  fileInfo: UploadedFileInfo | null
  extractedText: string | null
  // actions (functions that change the data)
  setFileInfo: (fileInfo: UploadedFileInfo | null) => void
  setExtractedText: (extractedText: string | null) => void
  clearFile: () => void
}

export const useFileUploadStore = create<FileUploadState>()(
  persist(
    (set) => ({
      fileInfo: null,
      extractedText: null,
      setFileInfo: (fileInfo) => set({ fileInfo }),
      setExtractedText: (extractedText) => set({ extractedText }),
      clearFile: () => set({ fileInfo: null, extractedText: null }),
    }),
    {
      name: 'file-upload',                                  // key name in sessionStorage
      storage: createJSONStorage(() => sessionStorage),     // survives refresh, cleared when tab closes
      partialize: (state) => ({ extractedText: state.extractedText }), // save only the text
    },
  ),
)
