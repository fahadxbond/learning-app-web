import { useMutation } from '@tanstack/react-query'
import { generateMatch } from '../services/matchApi'

export function useMatch() {
  const mutation = useMutation({
    mutationFn: generateMatch,             // the function that calls the backend
    onError: (err) => console.error(err),
  })

  return {
    pairs: mutation.data?.pairs ?? [],     // the result; empty list until it arrives
    isGenerating: mutation.isPending,      // true while the request is running
    error: mutation.isError ? 'Could not generate match pairs from this text.' : null,
    generate: (text: string) => mutation.mutate(text),  // starts the request
    clearPairs: () => mutation.reset(),
  }
}
