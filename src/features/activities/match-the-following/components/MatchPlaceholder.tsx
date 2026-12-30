import { useEffect, useMemo, useRef, useState } from 'react'
import { Button } from '../../../../components/Button'
import { notify } from '../../../notifications'
import { useMatch } from '../hooks/useMatch'
import './MatchPlaceholder.css'

interface Props {
  text: string
}

interface Point {
  x: number
  y: number
}

// Returns a new array in random order (Fisher-Yates shuffle). The original is not changed.
function shuffle<T>(items: T[]): T[] {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

function MatchPlaceholder({ text }: Props) {
  const { pairs, isGenerating, error, generate } = useMatch()

  const [selectedLeft, setSelectedLeft] = useState<string | null>(null)  // left item waiting for a match
  const [answers, setAnswers] = useState<Record<string, string>>({})      // left → the right item the student picked
  const [round, setRound] = useState(0)                                   // goes up on "Play again" to re-shuffle

  // The right column in random order. Re-shuffled when new pairs arrive or a new round starts.
  // eslint-disable-next-line react-hooks/exhaustive-deps -- round is only a trigger, not read inside
  const shuffledRights = useMemo(() => shuffle(pairs.map((p) => p.right)), [pairs, round])

  // ---- Everything below is worked out from `answers`, not stored ----
  const correctRightFor = (left: string) => pairs.find((p) => p.left === left)?.right
  const isCorrect = (left: string) => answers[left] === correctRightFor(left)
  const answeredLefts = Object.keys(answers)
  const usedRights = Object.values(answers)
  const correctCount = answeredLefts.filter(isCorrect).length
  const isComplete = pairs.length > 0 && answeredLefts.length === pairs.length

  // ---- Arrow drawing: remember where each box is on screen ----
  const containerRef = useRef<HTMLDivElement>(null)
  const boxRefs = useRef(new Map<string, HTMLButtonElement>())   // key: "L:<text>" or "R:<text>"
  const [points, setPoints] = useState<Record<string, Point>>({})

  // Measures the boxes. Runs once at the start, again whenever the columns change size
  // (window resize, text wrapping), and when the right column is re-shuffled.
  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const measure = () => {
      const box = container.getBoundingClientRect()
      const next: Record<string, Point> = {}
      boxRefs.current.forEach((el, key) => {
        const r = el.getBoundingClientRect()
        next[key] = {
          // arrows start at the RIGHT edge of a left box and end at the LEFT edge of a right box
          x: (key.startsWith('L:') ? r.right : r.left) - box.left,
          y: r.top + r.height / 2 - box.top,
        }
      })
      setPoints(next)
    }

    const observer = new ResizeObserver(measure)
    observer.observe(container)
    return () => observer.disconnect()
  }, [shuffledRights])

  // Saves (or forgets) a box element so it can be measured.
  const boxRef = (key: string) => (el: HTMLButtonElement | null) => {
    if (el) boxRefs.current.set(key, el)
    else boxRefs.current.delete(key)
  }

  // ---- Actions ----
  const resetBoard = () => {
    setSelectedLeft(null)
    setAnswers({})
  }

  const handleGenerate = () => {
    generate(text)
    resetBoard()
  }

  const handlePlayAgain = () => {
    resetBoard()
    setRound((r) => r + 1) // new shuffle of the right column
  }

  const handleLeftClick = (left: string) => {
    // clicking the same item again un-selects it
    setSelectedLeft((current) => (current === left ? null : left))
  }

  const handleRightClick = (right: string) => {
    if (!selectedLeft) return // pick a left item first

    // Lock in the answer, right or wrong. Both boxes become disabled.
    setAnswers((prev) => ({ ...prev, [selectedLeft]: right }))
    setSelectedLeft(null)

    const correct = right === correctRightFor(selectedLeft)
    const isLastPair = answeredLefts.length + 1 === pairs.length
    const finalScore = correctCount + (correct ? 1 : 0)

    if (isLastPair) {
      notify.info(`Finished! You got ${finalScore} of ${pairs.length} correct.`)
    } else if (correct) {
      notify.success('Correct match! 🎉')
    } else {
      notify.error('Wrong match.')
    }
  }

  return (
    <div>
      <h3>Match the Following</h3>

      {pairs.length === 0 && (
        <Button onClick={handleGenerate} disabled={isGenerating || !text}>
          {isGenerating ? 'Generating pairs...' : 'Generate Match the Following'}
        </Button>
      )}

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {pairs.length > 0 && (
        <>
          {isComplete ? (
            <div className="match__result">
              <p>
                <strong>Score: {correctCount} / {pairs.length}</strong>{' '}
                {correctCount === pairs.length ? '🏆 Perfect!' : 'Red arrows show the wrong matches.'}
              </p>
              <div className="match__actions">
                <Button onClick={handlePlayAgain}>Play again</Button>
                <Button onClick={handleGenerate} disabled={isGenerating}>New pairs</Button>
              </div>
            </div>
          ) : (
            <p>
              Click an item on the left, then its match on the right. You get one try per item.{' '}
              Answered: {answeredLefts.length}/{pairs.length} · Correct: {correctCount}
            </p>
          )}

          <div className="match__columns" ref={containerRef}>
            {/* Arrows layer: sits on top of the columns, ignores clicks */}
            <svg className="match__arrows">
              <defs>
                <marker id="match-arrow-green" viewBox="0 0 10 10" refX="9" refY="5"
                  markerWidth="7" markerHeight="7" orient="auto">
                  <path d="M0,0 L10,5 L0,10 z" fill="#16a34a" />
                </marker>
                <marker id="match-arrow-red" viewBox="0 0 10 10" refX="9" refY="5"
                  markerWidth="7" markerHeight="7" orient="auto">
                  <path d="M0,0 L10,5 L0,10 z" fill="#dc2626" />
                </marker>
              </defs>

              {answeredLefts.map((left) => {
                const from = points[`L:${left}`]
                const to = points[`R:${answers[left]}`]
                if (!from || !to) return null // not measured yet
                const color = isCorrect(left) ? 'green' : 'red'
                return (
                  <line
                    key={left}
                    x1={from.x + 4} y1={from.y}
                    x2={to.x - 4} y2={to.y}
                    className={`match__arrow match__arrow--${color}`}
                    markerEnd={`url(#match-arrow-${color})`}
                  />
                )
              })}
            </svg>

            <div className="match__column">
              {pairs.map((p) => {
                const isAnswered = p.left in answers
                let className = 'match__item'
                if (isAnswered) className += isCorrect(p.left) ? ' match__item--matched' : ' match__item--wrong'
                else if (selectedLeft === p.left) className += ' match__item--selected'

                return (
                  <button
                    key={p.left}
                    ref={boxRef(`L:${p.left}`)}
                    className={className}
                    onClick={() => handleLeftClick(p.left)}
                    disabled={isAnswered}
                  >
                    {p.left}
                  </button>
                )
              })}
            </div>

            <div className="match__column">
              {shuffledRights.map((right) => {
                const pickedBy = answeredLefts.find((left) => answers[left] === right)
                const isUsed = usedRights.includes(right)
                let className = 'match__item'
                if (pickedBy) className += isCorrect(pickedBy) ? ' match__item--matched' : ' match__item--wrong'

                return (
                  <button
                    key={right}
                    ref={boxRef(`R:${right}`)}
                    className={className}
                    onClick={() => handleRightClick(right)}
                    disabled={isUsed}
                  >
                    {right}
                  </button>
                )
              })}
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default MatchPlaceholder
