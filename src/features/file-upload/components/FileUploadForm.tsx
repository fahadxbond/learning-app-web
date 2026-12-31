import { Button } from '../../../components/Button'
import type { UploadedFileInfo } from '../types'
import './FileUploadForm.css'


interface FileUploadFormProps {
  fileInfo: UploadedFileInfo | null
  error: string | null
  extractedText: string | null
  isExtracting: boolean
  handleFileChange: (event: React.ChangeEvent<HTMLInputElement>) => void
  handleTextChange: (event: React.ChangeEvent<HTMLTextAreaElement>) => void
  clearFile: () => void
}

function FileUploadForm({
  fileInfo,
  error,
  extractedText,
  isExtracting,
  handleFileChange,
  handleTextChange,
  clearFile,
}: FileUploadFormProps) {

  return (
    <div className="file-upload">
      <div className="file-upload__left">
        <label className="file-upload__label" htmlFor="chapter-file">
          Upload a PDF or image of your chapter
        </label>

        <input id="chapter-file" type="file" accept=".pdf,image/*" onChange={handleFileChange} />

        {error && <p className="file-upload__error">{error}</p>}

        {fileInfo && (
          <div className="file-upload__info">
            <p>Selected file: {fileInfo.name}</p>
            <Button variant="secondary" onClick={clearFile}>Remove file</Button>
          </div>
        )}

        {isExtracting && <p>Extracting text...</p>}
      </div>

      {/* Always shown, so students can type or paste text without uploading a file */}
      <div className="file-upload__text">
        <label htmlFor="extracted-text">Chapter text</label>
        <textarea
          id="extracted-text"
          value={extractedText ?? ''}
          onChange={handleTextChange}
          placeholder="Upload a file, or type / paste your text here"
          rows={14}
          spellCheck={false}
        />
      </div>
    </div>
  )
}

export default FileUploadForm