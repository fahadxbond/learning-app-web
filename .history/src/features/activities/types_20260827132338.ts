export type ActivityType = 'quiz' | 'match-the-following' | 'fill-in-the-blanks' | 'drag-rearrange'

export interface ActivityOption {
  value: ActivityType
  label: string
}