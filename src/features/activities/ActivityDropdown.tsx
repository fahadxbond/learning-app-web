import { useNavigate } from 'react-router'
import { useFileUploadStore } from '../file-upload'
import { notify } from '../notifications'
import type { ActivityType, ActivityOption } from './types'

const ACTIVITY_OPTIONS: ActivityOption[] = [
  { value: 'quiz', label: 'Quiz' },
  { value: 'match-the-following', label: 'Match the Following' },
  { value: 'fill-in-the-blanks', label: 'Fill in the Blanks' },
  { value: 'drag-rearrange', label: 'Rearrange Words' },
]

function ActivityDropdown() {
  const navigate = useNavigate()
  const extractedText = useFileUploadStore((s) => s.extractedText)
  // an uploaded image is enough on its own: picture mode uses the image, not the text
  const hasImage = useFileUploadStore((s) => !!s.fileInfo?.file.type.startsWith('image/'))

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value as ActivityType
    if (!value) return

    // No real text (empty, or only spaces / blank lines) AND no image → explain instead of opening
    if (!extractedText?.trim() && !hasImage) {
      notify.warning('Please upload a file or type some text first.')
      return
    }

    navigate(`/activities/${value}`)
  }

  return (
    <select value="" onChange={handleChange}>
      <option value="">Choose an activity</option>
      {ACTIVITY_OPTIONS.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  )
}

export default ActivityDropdown
