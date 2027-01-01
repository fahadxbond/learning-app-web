import { useState } from 'react'
import { usePhotoProblem } from '../hooks/usePhotoProblem'
import { useStartLesson } from '../hooks/useStartLesson'
import './MathsTutor.css'

type Topic = { name: string; example: string; ready: boolean }

// Only linear equations work in Phase 1; the rest follow the plan's phases.
const TOPICS: Topic[] = [
  { name: 'Linear equations', example: '2x + 3 = 11', ready: true },
  { name: 'Quadratic equations', example: 'x² − 5x + 6 = 0', ready: false },
  { name: 'Graphs and functions', example: 'y = 2x + 1', ready: false },
  { name: 'Geometry and trigonometry', example: 'sin 30° = ?', ready: false },
]

function MathsHome() {
  const [problem, setProblem] = useState('')
  const lesson = useStartLesson()
  const photo = usePhotoProblem((read) => {
    setProblem(read)
    lesson.clearError()
  })

  const busy = lesson.isStarting || photo.isReading
  const error = photo.error ?? lesson.error

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    if (problem.trim()) lesson.start(problem)
  }

  return (
    <div className="maths">
      <div className="maths__crumbs">Learning / General</div>
      <h2 className="maths__title">Maths tutor</h2>
      <p className="maths__intro">
        Enter a problem and the tutor will solve it with you step by step. Then you try a similar one on your own.
      </p>

      <form className="maths-card" onSubmit={handleSubmit}>
        <label htmlFor="maths-problem" className="maths-card__label">Type a maths problem</label>
        <div className="maths-card__row">
          <input
            id="maths-problem"
            className="maths-input"
            type="text"
            autoComplete="off"
            placeholder="e.g. 2x + 3 = 11"
            value={problem}
            onChange={(e) => {
              setProblem(e.target.value)
              lesson.clearError()
            }}
          />
          <button type="submit" className="maths-btn maths-btn--primary" disabled={busy || !problem.trim()}>
            {lesson.isStarting ? 'Starting…' : 'Start lesson'}
          </button>
        </div>

        <div className="maths-card__row maths-card__row--photo">
          <span className="maths-muted">or</span>
          {/* The label is the visible button; the file input inside it is hidden */}
          <label className={`maths-btn maths-btn--secondary${busy ? ' maths-btn--disabled' : ''}`}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
              <circle cx="12" cy="13" r="3.5" />
            </svg>
            {photo.isReading ? 'Reading the photo…' : 'Upload a photo of the problem'}
            <input
              type="file"
              accept="image/png,image/jpeg"
              className="maths-visually-hidden"
              onChange={photo.handlePhoto}
              disabled={busy}
            />
          </label>
        </div>

        <div aria-live="polite">
          {photo.hasRead && !error && (
            <p className="maths-note">
              Check the equation we read from your photo. Fix it if needed, then press Start lesson.
            </p>
          )}
          {error && <p className="maths-error">{error}</p>}
        </div>
      </form>

      <h3 className="maths__subtitle">Or pick a topic</h3>
      <div className="maths-topics">
        {TOPICS.map((topic) => (
          <div key={topic.name} className={`maths-topic${topic.ready ? ' maths-topic--ready' : ''}`}>
            <div className="maths-topic__example">{topic.example}</div>
            <div className="maths-topic__name">{topic.name}</div>
            {topic.ready ? (
              <button
                type="button"
                className="maths-link-btn"
                onClick={() => {
                  setProblem(topic.example)
                  lesson.start(topic.example)
                }}
                disabled={busy}
              >
                Start →
              </button>
            ) : (
              <span className="maths-badge">Coming soon</span>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default MathsHome
