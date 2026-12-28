import { apiPost } from '../../../../services/api'
import type { QuizResponse } from '../types'

export async function generateQuiz(text: string): Promise<QuizResponse> {
  return apiPost<QuizResponse>('/generate-quiz', { text })
}