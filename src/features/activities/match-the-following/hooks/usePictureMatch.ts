import { useMutation } from '@tanstack/react-query'
import { generatePictureMatch } from '../services/pictureMatchApi'
import type { PictureMatchPair } from '../types'

// One shared empty list, so `pairs` doesn't become a "new" array on every render
const NO_PAIRS: PictureMatchPair[] = []

export function usePictureMatch() {
  const mutation = useMutation({
    mutationFn: generatePictureMatch,      // sends the image to the backend
    onError: (err) => console.error(err),
  })

  return {
    pairs: mutation.data?.pairs ?? NO_PAIRS,     // [{ label, box }], empty until it arrives
    isGenerating: mutation.isPending,
    // the backend's own message, e.g. "Couldn't find at least 2 pictures in this image."
    error: mutation.error?.message ?? null,
    generate: (image: File) => mutation.mutate(image),
    clearPairs: () => mutation.reset(),
  }
}
