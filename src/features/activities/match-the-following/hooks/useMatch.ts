import { useMutation } from '@tanstack/react-query'
import { generateMatch } from '../services/matchApi'
import type { MatchPair } from '../types'

// One shared empty list, so `pairs` doesn't become a "new" array on every render
const NO_PAIRS: MatchPair[] = []

export function useMatch() {
  const mutation = useMutation({
    mutationFn: generateMatch,             // the function that calls the backend
    onError: (err) => console.error(err),
  })

  return {
    pairs: mutation.data?.pairs ?? NO_PAIRS,     // the result; empty list until it arrives
    isGenerating: mutation.isPending,      // true while the request is running
    error: mutation.error?.message ?? null,  // the backend's own message
    generate: (text: string) => mutation.mutate(text),  // starts the request
    clearPairs: () => mutation.reset(),
  }
}
