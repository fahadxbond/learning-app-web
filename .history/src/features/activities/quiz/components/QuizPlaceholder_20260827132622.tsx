interface Props {
  text: string
}

function QuizPlaceholder({ text }: Props) {
  return (
    <div>
      <h3>Quiz</h3>
      <p>Coming soon — will generate questions from {text.length} characters of chapter text.</p>
    </div>
  )
}

export default QuizPlaceholder