import { useMutation } from '@tanstack/react-query'
import { generateQuiz } from '../services/quizApi'

export function useQuiz() {
  const mutation = useMutation({
    mutationFn: generateQuiz,              // the function that calls the backend
    onError: (err) => console.error(err),
  })

  return {
    quiz: mutation.data?.quiz ?? [],       // the result; empty list until it arrives
    isGenerating: mutation.isPending,      // true while the request is running
    error: mutation.isError ? 'Could not generate quiz from this text.' : null,
    generate: (text: string) => mutation.mutate(text),  // starts the request
    clearQuiz: () => mutation.reset(),
  }
}