import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { useMathTutorStore } from '../store/mathTutorStore'
import type { LessonStep, QuickCheck } from '../types'
import MathLine from './MathLine'
import { StepCard, StepRow } from './StepCard'
import './MathsTutor.css'

// "What is 8 ÷ 2?" -> "Think: 2 × ? = 8" (a hint for a wrong quick-check answer)
function wrongHint(check: QuickCheck): string {
  const match = check.question.match(/What is (.+) ÷ (.+)\?/)
  return match ? `Not quite. Think: ${match[2]} × ? = ${match[1]}` : 'Not quite. Try again.'
}

function rightMessage(check: QuickCheck): string {
  const sum = check.question.replace(/^What is /, '').replace(/\?$/, '')
  return `Yes! ${sum} = ${check.answer}`
}

function QuickCheckRow({ check, picked, onPick }: { check: QuickCheck; picked?: string; onPick: (o: string) => void }) {
  return (
    <StepRow label="Quick check">
      <div className="quick-check__question">{check.question}</div>
      <div className="quick-check__options">
        {check.options.map((option) => {
          const state = picked !== option ? '' : option === check.answer ? ' is-right' : ' is-wrong'
          return (
            <button key={option} type="button" className={`quick-check__option${state}`} onClick={() => onPick(option)}>
              {option}
            </button>
          )
        })}
      </div>
      <div aria-live="polite">
        {picked === check.answer && <p className="maths-good">{rightMessage(check)}</p>}
        {picked !== undefined && picked !== check.answer && <p className="maths-error">{wrongHint(check)}</p>}
      </div>
    </StepRow>
  )
}

function LessonStepCard({ step, number, picked, onPick }: {
  step: LessonStep
  number: number
  picked?: string
  onPick: (option: string) => void
}) {
  if (step.type === 'both_sides') {
    const move = `${step.operation.op} ${step.operation.number}`
    return (
      <StepCard label={`Step ${number}`} title={step.title}>
        <StepRow label="Instruction"><p className="step-card__text">{step.explain}</p></StepRow>
        <StepRow label="Action"><MathLine line={`${step.lhs} [${move}] = ${step.rhs} [${move}]`} /></StepRow>
        <StepRow label="Result"><MathLine line={step.result} /></StepRow>
        {step.check && <QuickCheckRow check={step.check} picked={picked} onPick={onPick} />}
      </StepCard>
    )
  }
  // substitute: "Check the answer"
  return (
    <StepCard label={`Step ${number}`} title={step.title}>
      <StepRow label="Instruction"><p className="step-card__text">{step.explain}</p></StepRow>
      <StepRow label="Action"><MathLine line={step.substituted} /></StepRow>
      <StepRow label="Result"><MathLine line={step.result} /></StepRow>
    </StepCard>
  )
}

function LessonView() {
  const lesson = useMathTutorStore((s) => s.lesson)
  const [shown, setShown] = useState(1)                              // how many cards are visible
  const [picked, setPicked] = useState<Record<number, string>>({})   // quick-check answer per step
  const lastCard = useRef<HTMLDivElement>(null)

  // Bring each new card into view (no smooth scrolling if the student asked for reduced motion)
  useEffect(() => {
    if (shown === 1) return
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    lastCard.current?.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'nearest' })
  }, [shown])

  if (!lesson) {
    return (
      <div className="maths">
        <p>No lesson yet. <Link to="/learning/maths">Enter a problem</Link> to start one.</p>
      </div>
    )
  }

  const total = lesson.steps.length + 1   // +1 for the first card, "Understand the problem"
  const isLast = shown === total

  return (
    <div className="maths">
      <div className="maths__crumbs"><Link to="/learning/maths">General</Link> / Linear equations / Lesson</div>

      <div className="lesson__head">
        <h2 className="maths__title">Solve {lesson.problem}</h2>
        <div className="lesson__progress">
          <span>Step {shown} of {total}</span>
          <div className="lesson__dots" aria-hidden="true">
            {Array.from({ length: total }, (_, i) => (
              <span key={i} className={`lesson__dot${i < shown ? ' is-done' : ''}`} />
            ))}
          </div>
        </div>
      </div>

      <section className="lesson__steps" aria-label="Working" aria-live="polite">
        <div ref={shown === 1 ? lastCard : undefined}>
          <StepCard label="Step 1" title="Understand the problem">
            <StepRow label="Goal"><p className="step-card__text">{lesson.goal}</p></StepRow>
            <StepRow label="Equation"><MathLine line={lesson.problem} /></StepRow>
          </StepCard>
        </div>
        {lesson.steps.slice(0, shown - 1).map((step, i) => (
          <div key={i} ref={i === shown - 2 ? lastCard : undefined}>
            <LessonStepCard
              step={step}
              number={i + 2}
              picked={picked[i]}
              onPick={(option) => setPicked((p) => ({ ...p, [i]: option }))}
            />
          </div>
        ))}
      </section>

      <div className="lesson__nav">
        <button
          type="button"
          className="maths-btn maths-btn--secondary"
          onClick={() => setShown((n) => Math.max(1, n - 1))}
          disabled={shown === 1}
        >
          Back
        </button>
        {isLast ? (
          <Link to="/learning/maths/practice" className="maths-btn maths-btn--success">Now you try</Link>
        ) : (
          <button type="button" className="maths-btn maths-btn--primary" onClick={() => setShown((n) => n + 1)}>
            Next step
          </button>
        )}
      </div>
    </div>
  )
}

export default LessonView
