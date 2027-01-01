import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import type { LessonResponse, Practice } from '../types'

// Holds the current lesson and practice problem, so the lesson and practice
// pages can show what the home page started. Saved in sessionStorage so a
// page refresh keeps it; closing the tab clears it.
interface MathTutorState {
  lesson: LessonResponse['lesson'] | null
  practice: Practice | null
  setLessonResponse: (response: LessonResponse) => void
  setPractice: (practice: Practice) => void
  clear: () => void
}

export const useMathTutorStore = create<MathTutorState>()(
  persist(
    (set) => ({
      lesson: null,
      practice: null,
      setLessonResponse: (response) => set({ lesson: response.lesson, practice: response.practice }),
      setPractice: (practice) => set({ practice }),
      clear: () => set({ lesson: null, practice: null }),
    }),
    {
      name: 'math-tutor',
      storage: createJSONStorage(() => sessionStorage),
    },
  ),
)
