import * as XLSX from 'xlsx'
import type { Question } from '../types'

type QuestionRow = {
  id: number
  category: string
  question: string
  option1: string
  option2: string
  option3?: string
  option4?: string
  correctIndex: number
}

function parseRow(row: QuestionRow, rowNumber: number): Question {
  const options = [row.option1, row.option2, row.option3, row.option4].filter(
    (option): option is string => typeof option === 'string' && option.trim() !== '',
  )

  if (!row.id || !row.category || !row.question || options.length < 2) {
    throw new Error(`Invalid question on row ${rowNumber}: missing required fields`)
  }

  const rawCorrectIndex = Number(row.correctIndex)
  if (!Number.isInteger(rawCorrectIndex)) {
    throw new Error(`Invalid correctIndex on row ${rowNumber}`)
  }

  // Excel uses 1-based option numbers (1 = option1, 4 = option4)
  const correctIndex =
    rawCorrectIndex >= 1 && rawCorrectIndex <= options.length
      ? rawCorrectIndex - 1
      : rawCorrectIndex

  if (correctIndex < 0 || correctIndex >= options.length) {
    throw new Error(`Invalid correctIndex on row ${rowNumber}`)
  }

  return {
    id: Number(row.id),
    category: String(row.category).trim(),
    question: String(row.question).trim(),
    options,
    correctIndex,
  }
}

export async function loadQuestions(url = '/questions.xlsx'): Promise<Question[]> {
  const response = await fetch(url)
  if (!response.ok) {
    throw new Error(`Failed to load questions (${response.status})`)
  }

  const buffer = await response.arrayBuffer()
  const workbook = XLSX.read(buffer, { type: 'array' })
  const sheetName = workbook.SheetNames[0]
  if (!sheetName) {
    throw new Error('Questions workbook has no sheets')
  }

  const rows = XLSX.utils.sheet_to_json<QuestionRow>(workbook.Sheets[sheetName])
  if (rows.length === 0) {
    throw new Error('Questions workbook is empty')
  }

  return rows.map((row, index) => parseRow(row, index + 2))
}
