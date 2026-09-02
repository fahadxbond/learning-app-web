import { useEffect, useState } from 'react'

// Example global hook - not tied to any one feature.
// Useful later e.g. for search boxes, auto-save, etc.
export function useDebounce<T>(value: T, delayMs = 300): T {
  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delayMs)
    return () => clearTimeout(timer)
  }, [value, delayMs])

  return debounced
}
