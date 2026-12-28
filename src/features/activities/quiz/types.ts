export interface MCQQuestion {
  question: string
  options: string[]
  correct_answer: string
}

export interface QuizResponse {
  quiz: MCQQuestion[]
}