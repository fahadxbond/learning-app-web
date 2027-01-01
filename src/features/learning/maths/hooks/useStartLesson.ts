import { useMutation } from '@tanstack/react-query'
import { useNavigate } from 'react-router'
import { getLesson } from '../services/mathTutorApi'
import { useMathTutorStore } from '../store/mathTutorStore'

// Asks the backend for a lesson, saves it, then opens the lesson page.
export function useStartLesson() {
  const navigate = useNavigate()
  const setLessonResponse = useMathTutorStore((s) => s.setLessonResponse)

  const mutation = useMutation({
    mutationFn: getLesson,
    onSuccess: (response) => {
      setLessonResponse(response)
      navigate('/learning/maths/lesson')
    },
  })

  return {
    start: (problem: string) => mutation.mutate(problem.trim()),
    isStarting: mutation.isPending,
    error: mutation.error?.message ?? null,   // e.g. "For now the tutor solves linear equations only…"
    clearError: () => mutation.reset(),
  }
}
