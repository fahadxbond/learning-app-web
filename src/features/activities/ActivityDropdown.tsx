import type { ActivityType, ActivityOption } from './types'

const ACTIVITY_OPTIONS: ActivityOption[] = [
  { value: 'quiz', label: 'Quiz' },
  { value: 'match-the-following', label: 'Match the Following' },
  { value: 'fill-in-the-blanks', label: 'Fill in the Blanks' },
  { value: 'drag-rearrange', label: 'Rearrange Words' },
]

interface ActivityDropdownProps {
  selectedActivity: ActivityType | null
  onSelectActivity: (activity: ActivityType | null) => void
}

function ActivityDropdown({ selectedActivity, onSelectActivity }: ActivityDropdownProps) {
  return (
    <select
      value={selectedActivity ?? ''}
      onChange={(e) => onSelectActivity((e.target.value || null) as ActivityType | null)}
    >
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