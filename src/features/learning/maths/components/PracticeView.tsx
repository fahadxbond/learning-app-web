import { useState } from 'react'
import { Link } from 'react-router'
import { useMutation } from '@tanstack/react-query'
import { getPractice } from '../services/mathTutorApi'
import { useMathTutorStore } from '../store/mathTutorStore'
import { StepCard, StepRow } from './StepCard'
import MathLine from './MathLine'
import PracticeStep from './PracticeStep'
import './MathsTutor.css'

// "Your turn": the student solves a similar problem one step at a time.
// Finished steps stay on the page and the next step opens below (design rule 8).
function PracticeView() {
  const lesson = useMathTutorStore((s) => s.lesson)
  const practice = useMathTutorStore((s) => s.practice)
  const setPractice = useMathTutorStore((s) => s.setPractice)
  const [doneCount, setDoneCount] = useState(0)

  const another = useMutation({
    mutationFn: getPractice,
    onSuccess: (next) => {
      setPractice(next)
      setDoneCount(0)
    },
  })

  if (!practice) {
    return (
      <div className="maths">
        <p>No practice problem yet. <Link to="/learning/maths">Start a lesson</Link> first.</p>
      </div>
    )
  }

  const solved = doneCount >= practice.steps.length

  return (
    <div className="maths">
      <div className="maths__crumbs"><Link to="/learning/maths">General</Link> / Linear equations / Your turn</div>
      <h2 className="maths__title">Your turn: solve {practice.problem}</h2>
      <p className="maths__intro">Same idea as the lesson. In each step, first write the action, then the result.</p>

      <div className="lesson__steps">
        {practice.steps.slice(0, doneCount).map((step, i) => {
          const move = `${step.operation.op} ${step.operation.number}`
          return (
            <StepCard key={i} label={`Step ${i + 1}`} title={step.title}>
              <StepRow label="Action"><MathLine line={`${step.lhs} [${move}] = ${step.rhs} [${move}]`} /></StepRow>
              <StepRow label="Result">
                <div className="practice-done-line">
                  <MathLine line={step.result} />
                  <span className="practice-correct">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    Correct
                  </span>
                </div>
              </StepRow>
            </StepCard>
          )
        })}

        {!solved && (
          // key: a fresh component (empty boxes) for each step and each new problem
          <PracticeStep
            key={`${practice.problem}-${doneCount}`}
            step={practice.steps[doneCount]}
            number={doneCount + 1}
            onDone={() => setDoneCount((n) => n + 1)}
          />
        )}

        {solved && (
          <div className="practice-solved" aria-live="polite">
            <div className="practice-solved__title">You solved it: {practice.answer}</div>
            <div className="practice-solved__actions">
              <button
                type="button"
                className="maths-btn maths-btn--primary"
                onClick={() => another.mutate(lesson?.problem ?? practice.problem)}
                disabled={another.isPending}
              >
                {another.isPending ? 'Making a new problem…' : 'Try another problem'}
              </button>
              <Link to="/learning/maths" className="maths-btn maths-btn--secondary">Back to topics</Link>
            </div>
            {another.error && <p className="maths-error">{another.error.message}</p>}
          </div>
        )}
      </div>

      <p className="maths-footnote">
        Try each action once by yourself first. If it is wrong, the Clue button opens. The clue helps you but never gives the answer.
      </p>
    </div>
  )
}

export default PracticeView
