import { useState } from 'react'
import { generateQuiz } from '../services/quizApi'
import type { MCQQuestion } from '../types'

export function useQuiz() {
  const [quiz, setQuiz] = useState<MCQQuestion[]>([])
  const [isGenerating, setIsGenerating] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const generate = async (text: string) => {
    setError(null)
    setIsGenerating(true)
    try {
      const result = await generateQuiz(text)
      setQuiz(result.quiz)
    } catch (err) {
      console.error(err)
      setError('Could not generate quiz from this text.')
    } finally {
      setIsGenerating(false)
    }
  }

  const clearQuiz = () => {
    setQuiz([])
    setError(null)
  }

  return { quiz, isGenerating, error, generate, clearQuiz }
}