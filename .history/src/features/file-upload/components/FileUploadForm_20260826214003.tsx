import { useFileUpload } from '../hooks/useFileUpload'
import { Button } from '../../../components/Button'
import './FileUploadForm.css'

function FileUploadForm() {
  const {
    fileInfo,
    error,
    extractedText,
    isExtracting,
    handleFileChange,
    handleTextChange,
    clearFile,
  } = useFileUpload()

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

      {extractedText !== null && (
        <div className="file-upload__text">
          <label htmlFor="extracted-text">Extracted text (editable)</label>
          <textarea
            id="extracted-text"
            value={extractedText}
            onChange={handleTextChange}
            rows={14}
            spellCheck={false}
          />
        </div>
      )}
    </div>
  )
}

export default FileUploadForm