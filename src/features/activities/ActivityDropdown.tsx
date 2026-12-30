import { useNavigate } from 'react-router'
import type { ActivityType, ActivityOption } from './types'

const ACTIVITY_OPTIONS: ActivityOption[] = [
  { value: 'quiz', label: 'Quiz' },
  { value: 'match-the-following', label: 'Match the Following' },
  { value: 'fill-in-the-blanks', label: 'Fill in the Blanks' },
  { value: 'drag-rearrange', label: 'Rearrange Words' },
]

function ActivityDropdown() {
  const navigate = useNavigate()

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value as ActivityType
    if (value) navigate(`/activities/${value}`)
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