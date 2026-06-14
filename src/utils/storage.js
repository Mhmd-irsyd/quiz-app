// src/utils/storage.js
// Persistence helpers for quiz state & results (localStorage)

const STATE_KEY = 'quizapp_state'
const RESULT_KEY = 'quizapp_result'

export function saveQuizState(state) {
  try {
    localStorage.setItem(STATE_KEY, JSON.stringify(state))
  } catch (e) {
    console.error('Failed to save quiz state', e)
  }
}

export function loadQuizState() {
  try {
    const raw = localStorage.getItem(STATE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function clearQuizState() {
  localStorage.removeItem(STATE_KEY)
}

export function saveQuizResult(result) {
  try {
    localStorage.setItem(RESULT_KEY, JSON.stringify(result))
  } catch (e) {
    console.error('Failed to save quiz result', e)
  }
}

export function loadQuizResult() {
  try {
    const raw = localStorage.getItem(RESULT_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function clearQuizResult() {
  localStorage.removeItem(RESULT_KEY)
}