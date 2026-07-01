import { useEffect, useState } from 'react'
import type { Question, QuizPhase } from './types'
import { loadQuestions } from './data/loadQuestions'
import { QuizStart } from './components/QuizStart'
import { QuizQuestion } from './components/QuizQuestion'
import { QuizResults } from './components/QuizResults'

export default function App() {
  const [questions, setQuestions] = useState<Question[]>([])
  const [loadError, setLoadError] = useState<string | null>(null)
  const [phase, setPhase] = useState<QuizPhase>('start')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<number, number>>({})

  useEffect(() => {
    loadQuestions()
      .then(setQuestions)
      .catch((error: unknown) => {
        setLoadError(error instanceof Error ? error.message : 'Failed to load questions')
      })
  }, [])

  const handleStart = () => {
    setPhase('quiz')
    setCurrentIndex(0)
    setAnswers({})
  }

  const handleSelect = (optionIndex: number) => {
    const question = questions[currentIndex]
    setAnswers((prev) => ({ ...prev, [question.id]: optionIndex }))
  }

  const handleSubmit = () => {
    setPhase('results')
  }

  const handleSkip = () => {
    const question = questions[currentIndex]
    setAnswers((prev) => {
      const next = { ...prev }
      delete next[question.id]
      return next
    })
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((i) => i + 1)
    } else {
      setPhase('results')
    }
  }

  const handleRetake = () => {
    setPhase('start')
    setCurrentIndex(0)
    setAnswers({})
  }

  const answeredCount = Object.keys(answers).length
  const currentQuestion = questions[currentIndex]

  return (
    <div className="app">
      <header className="app-header">
        <div className="logo">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M12 2C8 2 5 5 5 9c0 5 3 9 7 13 4-4 7-8 7-13 0-4-3-7-7-7z"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </svg>
          <span>Dental Quiz</span>
        </div>
      </header>

      <main className="app-main">
        {loadError && (
          <div className="load-error" role="alert">
            <p>Could not load quiz questions.</p>
            <p>{loadError}</p>
          </div>
        )}
        {!loadError && questions.length === 0 && (
          <p className="loading-message">Loading questions…</p>
        )}
        {!loadError && questions.length > 0 && phase === 'start' && (
          <QuizStart questionCount={questions.length} onStart={handleStart} />
        )}
        {!loadError && questions.length > 0 && phase === 'quiz' && (
          <QuizQuestion
            question={currentQuestion}
            questionIndex={currentIndex}
            totalQuestions={questions.length}
            selectedIndex={answers[currentQuestion.id] ?? null}
            onSelect={handleSelect}
            onPrevious={() => setCurrentIndex((i) => i - 1)}
            onNext={() => setCurrentIndex((i) => i + 1)}
            onSkip={handleSkip}
            onSubmit={handleSubmit}
            isFirst={currentIndex === 0}
            isLast={currentIndex === questions.length - 1}
            answeredCount={answeredCount}
          />
        )}
        {!loadError && questions.length > 0 && phase === 'results' && (
          <QuizResults questions={questions} answers={answers} onRetake={handleRetake} />
        )}
      </main>
    </div>
  )
}
