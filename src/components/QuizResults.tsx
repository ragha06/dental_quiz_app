import type { Question } from '../types'

type QuizResultsProps = {
  questions: Question[]
  answers: Record<number, number>
  onRetake: () => void
}

export function QuizResults({ questions, answers, onRetake }: QuizResultsProps) {
  const correctCount = questions.filter((q) => answers[q.id] === q.correctIndex).length
  const skippedCount = questions.filter((q) => answers[q.id] === undefined).length
  const total = questions.length
  const percentage = Math.round((correctCount / total) * 100)

  const getScoreMessage = () => {
    if (percentage >= 90) return 'Excellent work!'
    if (percentage >= 70) return 'Good job — keep practicing!'
    if (percentage >= 50) return 'Solid effort — review your answers below.'
    return 'Keep studying — use the review section to see what you missed.'
  }

  const getScoreClass = () => {
    if (percentage >= 90) return 'score-excellent'
    if (percentage >= 70) return 'score-good'
    if (percentage >= 50) return 'score-fair'
    return 'score-needs-work'
  }

  return (
    <div className="results-screen">
      <div className={`score-card ${getScoreClass()}`}>
        <p className="score-label">Your Score</p>
        <p className="score-value">
          {correctCount}
          <span className="score-total"> / {total}</span>
        </p>
        <p className="score-percentage">{percentage}%</p>
        {skippedCount > 0 && (
          <p className="score-skipped">{skippedCount} question{skippedCount === 1 ? '' : 's'} skipped</p>
        )}
        <p className="score-message">{getScoreMessage()}</p>
      </div>

      <section className="review-section">
        <h2>Answer Review</h2>
        <p className="review-intro">
          Review each question below. Green indicates correct answers; red shows incorrect or skipped questions.
        </p>

        <div className="review-list">
          {questions.map((q, index) => {
            const userAnswer = answers[q.id]
            const isSkipped = userAnswer === undefined
            const isCorrect = !isSkipped && userAnswer === q.correctIndex
            const userOption = !isSkipped ? q.options[userAnswer] : null
            const correctOption = q.options[q.correctIndex]

            return (
              <article
                key={q.id}
                className={`review-card ${isCorrect ? 'review-correct' : isSkipped ? 'review-skipped' : 'review-incorrect'}`}
              >
                <header className="review-card-header">
                  <span className="review-number">Q{index + 1}</span>
                  <span className="category-badge">{q.category}</span>
                  <span
                    className={`result-badge ${isCorrect ? 'badge-correct' : isSkipped ? 'badge-skipped' : 'badge-incorrect'}`}
                  >
                    {isCorrect ? 'Correct' : isSkipped ? 'Skipped' : 'Incorrect'}
                  </span>
                </header>

                <h3 className="review-question">{q.question}</h3>

                <div className="review-answers">
                  {isSkipped && (
                    <div className="answer-row answer-skipped">
                      <span className="answer-label">Your answer</span>
                      <span>Skipped</span>
                    </div>
                  )}
                  {!isCorrect && !isSkipped && userOption && (
                    <div className="answer-row answer-wrong">
                      <span className="answer-label">Your answer</span>
                      <span>{userOption}</span>
                    </div>
                  )}
                  <div className="answer-row answer-correct">
                    <span className="answer-label">Correct answer</span>
                    <span>{correctOption}</span>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      <div className="results-actions">
        <button className="btn btn-primary btn-lg" onClick={onRetake}>
          Retake Quiz
        </button>
      </div>
    </div>
  )
}
