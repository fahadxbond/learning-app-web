import { apiPost, apiUpload } from '../../../../services/api'
import type {
  CheckActionRequest,
  CheckResponse,
  CheckResultRequest,
  LessonResponse,
  Practice,
} from '../types'

// The backend's /math-tutor endpoints (routers/math_tutor.py).

export function getLesson(problem: string): Promise<LessonResponse> {
  return apiPost<LessonResponse>('/math-tutor/lesson', { problem })
}

export function getPractice(problem: string): Promise<Practice> {
  return apiPost<Practice>('/math-tutor/practice', { problem })
}

export function checkAction(request: CheckActionRequest): Promise<CheckResponse> {
  return apiPost<CheckResponse>('/math-tutor/check-action', request)
}

export function checkResult(request: CheckResultRequest): Promise<CheckResponse> {
  return apiPost<CheckResponse>('/math-tutor/check-result', request)
}

// Reads a photo of a problem with the backend's existing OCR (/extract-text)
// and returns the line that looks like the equation. The student checks it
// before the lesson starts, because OCR can misread maths symbols.
export async function readProblemFromPhoto(photo: File): Promise<string> {
  const { text } = await apiUpload<{ text: string }>('/extract-text', photo)
  return pickEquation(text)
}

export function pickEquation(text: string): string {
  const lines = text
    .split('\n')
    .map((line) => line.replace(/\s+/g, ' ').trim())
    .filter(Boolean)
  const equation = lines.find((line) => line.includes('=')) ?? lines[0] ?? ''
  return equation.replace(/[—–]/g, '−')
}
