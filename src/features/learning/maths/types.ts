// Types for the maths tutor. They match the backend's schemas/math_tutor_schemas.py:
// keep the two in step when either changes.
//
// Every step has a `type`. TypeScript narrows on it, e.g.
//   if (step.type === 'both_sides') { step.operation ... }
// A new kind of step (e.g. 'rewrite' for quadratics) is a new type added to the unions.

export type Op = '+' | '−' | '×' | '÷'

export type Operation = {
  op: Op
  number: string          // "3", "3x", "1/2"
}

export type QuickCheck = {
  question: string
  options: string[]
  answer: string
}

// ---------- Lesson (the tutor shows the work) ----------

export type BothSidesStep = {
  type: 'both_sides'
  title: string           // "Subtract 3 from both sides"
  explain: string
  lhs: string             // "2x + 3"
  rhs: string             // "11"
  operation: Operation
  result: string          // "2x = 8"
  check: QuickCheck | null
}

export type SubstituteStep = {
  type: 'substitute'
  title: string           // "Check the answer"
  explain: string
  variable: string        // "x"
  value: string           // "4"
  substituted: string     // "2 × [4] + 3 = 11"; text in [ ] gets the yellow box
  result: string          // "11 = 11"
}

export type LessonStep = BothSidesStep | SubstituteStep

export type Lesson = {
  problem: string
  goal: string
  steps: LessonStep[]
  answer: string
}

// ---------- Practice (the student does the work) ----------

export type PracticeBothSidesStep = {
  type: 'both_sides'
  title: string           // show only after the step is done
  lhs: string
  rhs: string
  operation: Operation    // the expected action; clue boxes show its op
  result: string          // the expected new equation
  clue: string
}

export type PracticeStep = PracticeBothSidesStep

export type Practice = {
  problem: string
  steps: PracticeStep[]
  answer: string
}

// ---------- API ----------

export type LessonResponse = {
  lesson: Lesson
  practice: Practice
}

export type CheckActionRequest = {
  lhs: string
  rhs: string
  action?: string         // typed action: "-5", "subtract 5"
  left?: string           // clue box on the left side
  right?: string          // clue box on the right side
}

export type CheckResultRequest = {
  lhs: string
  rhs: string
  operation: Operation
  result: string
}

export type CheckResponse = {
  correct: boolean
  left_correct: boolean | null    // per-side ✓ / ✗
  right_correct: boolean | null
  message: string | null          // short feedback, never the answer
}
