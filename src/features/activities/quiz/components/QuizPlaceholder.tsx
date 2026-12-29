import { useState } from 'react'
import { Button } from '../../../../components/Button'
import { useQuiz } from '../hooks/useQuiz'
import { notify } from '../../../notifications'

interface Props {
  text: string
}

function QuizPlaceholder({ text }: Props) {
  const { quiz, isGenerating, error, generate } = useQuiz()
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({})

  const handleGenerate = () => {
    generate(text)
    setSelectedAnswers({})
  }

  const handleSelect = (questionIndex: number, option: string) => {
    setSelectedAnswers((prev) => ({ ...prev, [questionIndex]: option }))
    if (option === quiz[questionIndex].correct_answer) {
      notify.success('Correct answer! 🎉')
    } else {
      notify.error('Wrong answer. The correct answer is highlighted in green.')
    }
  }

  return (
    <div>
      <h3>Quiz</h3>

      {quiz.length === 0 && (
        <Button onClick={handleGenerate} disabled={isGenerating || !text}>
          {isGenerating ? 'Generating quiz...' : 'Generate Quiz'}
        </Button>
      )}

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {quiz.map((q, index) => {
        const selected = selectedAnswers[index]
        return (
          <div key={index} style={{ marginBottom: '1.5rem' }}>
            <p><strong>{index + 1}. {q.question}</strong></p>
            <ul style={{ listStyle: 'none', paddingLeft: 0 }}>
              {q.options.map((option, i) => {
                const isSelected = selected === option
                const isCorrect = option === q.correct_answer
                const showResult = selected !== undefined

                let color = undefined
                if (showResult && isSelected) {
                  color = isCorrect ? 'green' : 'red'
                } else if (showResult && isCorrect) {
                  color = 'green'
                }

                return (
                  <li key={i} style={{ color }}>
                    <label>
                      <input
                        type="radio"
                        name={`question-${index}`}
                        value={option}
                        checked={isSelected}
                        onChange={() => handleSelect(index, option)}
                        disabled={showResult}
                      />
                      {' '}{option}
                    </label>
                  </li>
                )
              })}
            </ul>
          </div>
        )
      })}
    </div>
  )
}

export default QuizPlaceholder