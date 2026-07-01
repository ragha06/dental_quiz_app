type QuizStartProps = {
  questionCount: number
  onStart: () => void
}

export function QuizStart({ questionCount, onStart }: QuizStartProps) {
  return (
    <div className="start-screen">
      <div className="start-icon" aria-hidden="true">
        <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="32" cy="32" r="30" stroke="currentColor" strokeWidth="2" />
          <path
            d="M22 28c0-4 3-8 10-8s10 4 10 8c0 6-4 14-10 18-6-4-10-12-10-18z"
            fill="currentColor"
            opacity="0.2"
          />
          <path
            d="M22 28c0-4 3-8 10-8s10 4 10 8c0 6-4 14-10 18-6-4-10-12-10-18z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <h1>Dental Quiz Practice</h1>
      <p className="start-subtitle">
        Test your knowledge across anatomy, periodontics, endodontics, and more.
        Skip any question you are unsure about and review your answers at the end.
      </p>
      <ul className="start-features">
        <li>{questionCount} multiple-choice questions</li>
        <li>Navigate freely between questions</li>
        <li>Skip questions without answering</li>
        <li>Instant score with full answer review</li>
      </ul>
      <button className="btn btn-primary btn-lg" onClick={onStart}>
        Start Quiz
      </button>
    </div>
  )
}
