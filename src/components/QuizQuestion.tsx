import type { Question } from '../types'

type QuizQuestionProps = {
  question: Question
  questionIndex: number
  totalQuestions: number
  selectedIndex: number | null
  onSelect: (index: number) => void
  onPrevious: () => void
  onNext: () => void
  onSkip: () => void
  onSubmit: () => void
  isFirst: boolean
  isLast: boolean
  answeredCount: number
}

export function QuizQuestion({
  question,
  questionIndex,
  totalQuestions,
  selectedIndex,
  onSelect,
  onPrevious,
  onNext,
  onSkip,
  onSubmit,
  isFirst,
  isLast,
  answeredCount,
}: QuizQuestionProps) {
  const progress = ((questionIndex + 1) / totalQuestions) * 100
  const skippedCount = totalQuestions - answeredCount

  return (
    <div className="quiz-screen">
      <header className="quiz-header">
        <div className="quiz-meta">
          <span className="category-badge">{question.category}</span>
          <span className="question-counter">
            Question {questionIndex + 1} of {totalQuestions}
          </span>
        </div>
        <div className="progress-bar" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
        <p className="answered-status">
          {answeredCount} answered · {skippedCount} skipped
        </p>
      </header>

      <div className="question-card">
        <h2 className="question-text">{question.question}</h2>
        <fieldset className="options-list">
          <legend className="sr-only">Select your answer</legend>
          {question.options.map((option, index) => {
            const isSelected = selectedIndex === index
            const letter = String.fromCharCode(65 + index)
            return (
              <label key={index} className={`option ${isSelected ? 'option-selected' : ''}`}>
                <input
                  type="radio"
                  name={`question-${question.id}`}
                  value={index}
                  checked={isSelected}
                  onChange={() => onSelect(index)}
                />
                <span className="option-letter">{letter}</span>
                <span className="option-text">{option}</span>
              </label>
            )
          })}
        </fieldset>
      </div>

      <nav className="quiz-nav">
        <button className="btn btn-secondary" onClick={onPrevious} disabled={isFirst}>
          Previous
        </button>
        <div className="quiz-nav-right">
          <button className="btn btn-secondary" onClick={onSkip}>
            {isLast ? 'Skip & Submit' : 'Skip'}
          </button>
          {!isLast && (
            <button className="btn btn-primary" onClick={onNext}>
              Next
            </button>
          )}
          {isLast && (
            <button className="btn btn-primary" onClick={onSubmit}>
              Submit Quiz
            </button>
          )}
        </div>
      </nav>
    </div>
  )
}
