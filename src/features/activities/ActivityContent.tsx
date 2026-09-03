import type { ActivityType } from './types'
import QuizPlaceholder from './quiz/components/QuizPlaceholder'
import MatchPlaceholder from './match-the-following/components/MatchPlaceholder'
import FillBlanksPlaceholder from './fill-in-the-blanks/components/FillBlanksPlaceholder'
import DragRearrangePlaceholder from './drag-rearrange/components/DragRearrangePlaceholder'

interface ActivityContentProps {
  selectedActivity: ActivityType | null
  extractedText: string
}

function ActivityContent({ selectedActivity, extractedText }: ActivityContentProps) {
  if (!selectedActivity) return null

  return (
    <div className="activity-content">
      {selectedActivity === 'quiz' && <QuizPlaceholder text={extractedText} />}
      {selectedActivity === 'match-the-following' && <MatchPlaceholder text={extractedText} />}
      {selectedActivity === 'fill-in-the-blanks' && <FillBlanksPlaceholder text={extractedText} />}
      {selectedActivity === 'drag-rearrange' && <DragRearrangePlaceholder text={extractedText} />}
    </div>
  )
}

export default ActivityContent