import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import App from './App.tsx'
import { FileUploadProvider } from './providers/FileUploadProvider'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <FileUploadProvider>
        <App />
      </FileUploadProvider>
    </BrowserRouter>
  </StrictMode>,
)