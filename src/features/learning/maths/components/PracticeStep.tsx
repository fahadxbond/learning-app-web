import { useState } from 'react'
import { checkAction, checkResult } from '../services/mathTutorApi'
import type { CheckResponse, PracticeStep as PracticeStepData } from '../types'
import { StepCard, StepRow } from './StepCard'
import MathLine from './MathLine'

// The step the student is working on. Rules from the design:
//  - Action first (what you do to both sides); Result opens only after the action is correct.
//  - Clue opens only after one wrong action. It shows the operator and an empty box on each side.
//  - Each part is checked on its own: green ✓ or red ✗. What the student typed is never cleared.

const ACTION_KEYS = ['+', '−', '×', '÷']
const RESULT_KEYS = ['x', '=']

function Tick({ ok, label }: { ok: boolean; label: string }) {
  return (
    <span role="img" aria-label={ok ? `${label} correct` : `${label} wrong`} className={`practice-mark ${ok ? 'is-right' : 'is-wrong'}`}>
      {ok ? '✓' : '✗'}
    </span>
  )
}

function CorrectBadge() {
  return (
    <span className="practice-correct">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
        <path d="M5 12l5 5 9-10" />
      </svg>
      Correct
    </span>
  )
}

function Keys({ keys, onPress }: { keys: string[]; onPress: (key: string) => void }) {
  return (
    <div className="practice-keys">
      {keys.map((key) => (
        <button key={key} type="button" className="practice-key" aria-label={`Insert ${key}`} onClick={() => onPress(key)}>
          {key}
        </button>
      ))}
    </div>
  )
}

function PracticeStep({ step, number, onDone }: { step: PracticeStepData; number: number; onDone: () => void }) {
  // Action row
  const [action, setAction] = useState('')
  const [actionMessage, setActionMessage] = useState<string | null>(null)
  const [triedOnce, setTriedOnce] = useState(false)
  const [clueOpen, setClueOpen] = useState(false)
  const [left, setLeft] = useState('')
  const [right, setRight] = useState('')
  const [boxes, setBoxes] = useState<CheckResponse | null>(null)
  const [actionDone, setActionDone] = useState(false)
  // Result row
  const [result, setResult] = useState('')
  const [resultCheck, setResultCheck] = useState<CheckResponse | null>(null)
  const [busy, setBusy] = useState(false)
  const [networkError, setNetworkError] = useState<string | null>(null)

  const move = `${step.operation.op} ${step.operation.number}`
  const equation = { lhs: step.lhs, rhs: step.rhs }

  async function run(request: () => Promise<void>) {
    setBusy(true)
    setNetworkError(null)
    try {
      await request()
    } catch (err) {
      setNetworkError(err instanceof Error ? err.message : 'Something went wrong. Try again.')
    } finally {
      setBusy(false)
    }
  }

  const submitAction = () => {
    if (!action.trim() || busy) return
    run(async () => {
      const response = await checkAction({ ...equation, action })
      if (response.correct) {
        setActionDone(true)
        setActionMessage(null)
      } else {
        setTriedOnce(true)
        setActionMessage(response.message)
      }
    })
  }

  const submitBoxes = () => {
    if ((!left.trim() && !right.trim()) || busy) return
    run(async () => {
      const response = await checkAction({ ...equation, left, right })
      setBoxes(response)
      if (response.correct) setActionDone(true)
    })
  }

  const submitResult = () => {
    if (!result.trim() || busy) return
    run(async () => {
      const response = await checkResult({ ...equation, operation: step.operation, result })
      setResultCheck(response)
      if (response.correct) onDone()
    })
  }

  const onEnter = (submit: () => void) => (event: React.KeyboardEvent) => {
    if (event.key === 'Enter') submit()
  }

  // The student's result split at "=", so each side can show its own ✓ / ✗
  const resultSides = result.split('=')
  const showResultParts =
    resultCheck && !resultCheck.correct && resultCheck.left_correct !== null && resultSides.length === 2

  return (
    <StepCard label={`Step ${number}`} title="Your turn">
      <StepRow label="Equation">
        <MathLine line={`${step.lhs} = ${step.rhs}`} />
      </StepRow>

      <StepRow label="Action">
        {actionDone ? (
          <div className="practice-done-line">
            <MathLine line={`${step.lhs} [${move}] = ${step.rhs} [${move}]`} />
            <CorrectBadge />
          </div>
        ) : !clueOpen ? (
          <>
            <label htmlFor={`action-${number}`} className="practice-label">What will you do to both sides?</label>
            <div className="practice-input-row">
              <input
                id={`action-${number}`}
                className="maths-input"
                type="text"
                autoComplete="off"
                placeholder="e.g. + 2"
                value={action}
                onChange={(e) => { setAction(e.target.value); setActionMessage(null) }}
                onKeyDown={onEnter(submitAction)}
              />
              <button type="button" className="maths-btn maths-btn--primary practice-check" onClick={submitAction} disabled={busy}>
                Check
              </button>
            </div>
            <div className="practice-tools">
              <Keys keys={ACTION_KEYS} onPress={(key) => { setAction((a) => a + key); setActionMessage(null) }} />
              <button
                type="button"
                className={`practice-clue${triedOnce ? ' is-ready' : ''}`}
                onClick={() => setClueOpen(true)}
                disabled={!triedOnce}
                title={triedOnce ? undefined : 'Try once by yourself first'}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z" />
                </svg>
                Clue
              </button>
            </div>
            <div aria-live="polite">{actionMessage && <p className="maths-error">{actionMessage}</p>}</div>
          </>
        ) : (
          <>
            <div className="maths-line">
              <span>{step.lhs}</span>
              <span className="practice-box-wrap">
                {step.operation.op}
                <input
                  className={`practice-box${boxes?.left_correct === true ? ' is-right' : boxes?.left_correct === false ? ' is-wrong' : ''}`}
                  aria-label="Number for the left side"
                  autoComplete="off"
                  value={left}
                  onChange={(e) => setLeft(e.target.value)}
                  onKeyDown={onEnter(submitBoxes)}
                />
                {boxes?.left_correct != null && <Tick ok={boxes.left_correct} label="Left box" />}
              </span>
              <span>= {step.rhs}</span>
              <span className="practice-box-wrap">
                {step.operation.op}
                <input
                  className={`practice-box${boxes?.right_correct === true ? ' is-right' : boxes?.right_correct === false ? ' is-wrong' : ''}`}
                  aria-label="Number for the right side"
                  autoComplete="off"
                  value={right}
                  onChange={(e) => setRight(e.target.value)}
                  onKeyDown={onEnter(submitBoxes)}
                />
                {boxes?.right_correct != null && <Tick ok={boxes.right_correct} label="Right box" />}
              </span>
              <button type="button" className="maths-btn maths-btn--primary practice-check" onClick={submitBoxes} disabled={busy}>
                Check
              </button>
            </div>
            <p className="practice-clue-text">
              <b>Clue:</b> {step.clue} Type the same {/[a-z]/i.test(step.operation.number) ? 'term' : 'number'} in both boxes.
            </p>
            <div aria-live="polite">{boxes?.message && <p className="maths-error">{boxes.message}</p>}</div>
          </>
        )}
      </StepRow>

      <StepRow label="Result">
        {!actionDone ? (
          <p className="step-card__text maths-muted-text">Finish the action first. Then write what you get.</p>
        ) : (
          <>
            <label htmlFor={`result-${number}`} className="practice-label">What do you get?</label>
            <div className="practice-input-row">
              <input
                id={`result-${number}`}
                className="maths-input"
                type="text"
                autoComplete="off"
                placeholder="Type the new equation"
                value={result}
                onChange={(e) => { setResult(e.target.value); setResultCheck(null) }}
                onKeyDown={onEnter(submitResult)}
              />
              <button type="button" className="maths-btn maths-btn--primary practice-check" onClick={submitResult} disabled={busy}>
                Check
              </button>
            </div>
            <div className="practice-tools">
              <Keys keys={RESULT_KEYS} onPress={(key) => { setResult((r) => r + key); setResultCheck(null) }} />
            </div>
            <div aria-live="polite">
              {showResultParts && (
                <div className="maths-line practice-parts">
                  <span className={`practice-part ${resultCheck.left_correct ? 'is-right' : 'is-wrong'}`}>
                    {resultSides[0].trim()} {resultCheck.left_correct ? '✓' : '✗'}
                  </span>
                  <span>=</span>
                  <span className={`practice-part ${resultCheck.right_correct ? 'is-right' : 'is-wrong'}`}>
                    {resultSides[1].trim()} {resultCheck.right_correct ? '✓' : '✗'}
                  </span>
                </div>
              )}
              {resultCheck && !resultCheck.correct && resultCheck.message && (
                <p className="maths-error">{resultCheck.message}</p>
              )}
            </div>
          </>
        )}
      </StepRow>
      {networkError && <p className="maths-error practice-network">{networkError}</p>}
    </StepCard>
  )
}

export default PracticeStep
