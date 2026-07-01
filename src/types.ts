export type Question = {
  id: number
  category: string
  question: string
  options: string[]
  correctIndex: number
}

export type QuizPhase = 'start' | 'quiz' | 'results'
