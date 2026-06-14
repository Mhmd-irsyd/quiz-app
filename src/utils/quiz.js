// src/utils/quiz.js
// Helpers for fetching & normalizing questions from Open Trivia DB

export const QUIZ_CONFIG = {
  amount: 10,
  type: 'multiple', // 'multiple' | 'boolean'
  difficulty: 'medium', // 'easy' | 'medium' | 'hard'
  duration: 300, // seconds (5 minutes)
}

// Decode HTML entities returned by opentdb (e.g. &quot;, &#039;, &amp;)
export function decodeHtml(html) {
  const txt = document.createElement('textarea')
  txt.innerHTML = html
  return txt.value
}

// Fisher-Yates shuffle (returns a new array, does not mutate input)
export function shuffleArray(array) {
  const result = [...array]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

export async function fetchQuizQuestions({
  amount = QUIZ_CONFIG.amount,
  type = QUIZ_CONFIG.type,
  difficulty = QUIZ_CONFIG.difficulty,
} = {}) {
  const params = new URLSearchParams({
    amount: String(amount),
    type,
    difficulty,
  })

  const url = `https://opentdb.com/api.php?${params.toString()}`

  const res = await fetch(url)
  if (!res.ok) {
    throw new Error(`Gagal memuat soal (status ${res.status})`)
  }

  const data = await res.json()

  // response_code: 0 = success
  if (data.response_code !== 0 || !Array.isArray(data.results) || data.results.length === 0) {
    throw new Error('Gagal memuat soal dari server. Silakan coba lagi.')
  }

  return data.results.map((q, index) => {
    const question = decodeHtml(q.question)
    const correctAnswer = decodeHtml(q.correct_answer)
    const incorrectAnswers = q.incorrect_answers.map(decodeHtml)
    const allOptions = shuffleArray([correctAnswer, ...incorrectAnswers])

    return {
      id: index,
      category: decodeHtml(q.category),
      difficulty: q.difficulty,
      type: q.type,
      question,
      correctAnswer,
      options: allOptions,
    }
  })
}