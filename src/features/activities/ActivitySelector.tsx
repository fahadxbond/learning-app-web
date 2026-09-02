import type { ActivityType, ActivityOption } from './types'
import QuizPlaceholder from './quiz/components/QuizPlaceholder'
import MatchPlaceholder from './match-the-following/components/MatchPlaceholder'
import FillBlanksPlaceholder from './fill-in-the-blanks/components/FillBlanksPlaceholder'
import DragRearrangePlaceholder from './drag-rearrange/components/DragRearrangePlaceholder'
import './ActivitySelector.css'

const ACTIVITY_OPTIONS: ActivityOption[] = [
  { value: 'quiz', label: 'Quiz' },
  { value: 'match-the-following', label: 'Match the Following' },
  { value: 'fill-in-the-blanks', label: 'Fill in the Blanks' },
  { value: 'drag-rearrange', label: 'Rearrange Words' },
]

interface ActivitySelectorProps {
  extractedText: string
  selectedActivity: ActivityType | null
  onSelectActivity: (activity: ActivityType | null) => void
}

function ActivitySelector({ extractedText, selectedActivity, onSelectActivity }: ActivitySelectorProps) {
  return (
    <div className="activity-selector">
      <label htmlFor="activity-dropdown">Choose an activity</label>
      <select
        id="activity-dropdown"
        value={selectedActivity ?? ''}
        onChange={(e) => onSelectActivity((e.target.value || null) as ActivityType | null)}
      >
        <option value="">-- Select --</option>
        {ACTIVITY_OPTIONS.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>

      <div className="activity-selector__content">
        {selectedActivity === 'quiz' && <QuizPlaceholder text={extractedText} />}
        {selectedActivity === 'match-the-following' && <MatchPlaceholder text={extractedText} />}
        {selectedActivity === 'fill-in-the-blanks' && <FillBlanksPlaceholder text={extractedText} />}
        {selectedActivity === 'drag-rearrange' && <DragRearrangePlaceholder text={extractedText} />}
      </div>
    </div>
  )
}

export default ActivitySelector