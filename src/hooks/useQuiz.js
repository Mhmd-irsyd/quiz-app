// src/hooks/useQuiz.js
import { useState, useCallback, useEffect, useRef } from 'react'
import { fetchQuizQuestions, QUIZ_CONFIG } from '../utils/quiz'
import {
  saveQuizState,
  loadQuizState,
  clearQuizState,
  saveQuizResult,
  clearQuizResult,
} from '../utils/storage'
import { getSession } from '../utils/auth'

export function useQuiz() {
  const [questions, setQuestions] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState([])
  const [startedAt, setStartedAt] = useState(null)
  // initialTimeLeft: the seed value passed to useTimer (only changes on start/resume)
  const [initialTimeLeft, setInitialTimeLeft] = useState(QUIZ_CONFIG.duration)
  const [status, setStatus] = useState('idle') // idle | loading | active | finished | error
  const [error, setError] = useState(null)
  const [savedState, setSavedState] = useState(null) // pending resume check

  // On mount: check for resumable state (run once, ignore StrictMode second call)
  const checkedRef = useRef(false)
  useEffect(() => {
    if (checkedRef.current) return
    checkedRef.current = true

    const session = getSession()
    if (!session) return

    const state = loadQuizState()
    if (
      state &&
      state.username === session.username &&
      Array.isArray(state.questions) &&
      state.questions.length > 0
    ) {
      const elapsed = Math.floor((Date.now() - state.startedAt) / 1000)
      const remaining = state.totalDuration - elapsed

      if (remaining <= 0) {
        // Timer already expired — go straight to result
        finishQuiz(state.questions, state.answers, true)
        clearQuizState()
      } else {
        setSavedState({ ...state, computedTimeLeft: remaining })
      }
    }
  }, [])

  const startNew = useCallback(async () => {
    setSavedState(null)
    setStatus('loading')
    setError(null)

    try {
      const qs = await fetchQuizQuestions()
      const now = Date.now()
      const session = getSession()

      const initialAnswers = Array(qs.length).fill(null)

      setQuestions(qs)
      setCurrentIndex(0)
      setAnswers(initialAnswers)
      setStartedAt(now)
      setInitialTimeLeft(QUIZ_CONFIG.duration)
      setStatus('active')

      saveQuizState({
        username: session?.username,
        questions: qs,
        currentIndex: 0,
        answers: initialAnswers,
        startedAt: now,
        totalDuration: QUIZ_CONFIG.duration,
      })
    } catch (err) {
      setError(err.message || 'Gagal memuat soal.')
      setStatus('error')
    }
  }, [])

  const resumeQuiz = useCallback(() => {
    if (!savedState) return

    setQuestions(savedState.questions)
    setCurrentIndex(savedState.currentIndex)
    setAnswers(savedState.answers)
    setStartedAt(savedState.startedAt)
    setInitialTimeLeft(savedState.computedTimeLeft)
    setStatus('active')
    setSavedState(null)
  }, [savedState])

  const dismissResume = useCallback(() => {
    clearQuizState()
    setSavedState(null)
    startNew()
  }, [startNew])

  const answerQuestion = useCallback(
    (answer) => {
      if (status !== 'active') return

      const session = getSession()
      const newAnswers = [...answers]
      newAnswers[currentIndex] = answer

      const nextIndex = currentIndex + 1
      setAnswers(newAnswers)

      if (nextIndex >= questions.length) {
        // Last question answered
        finishQuiz(questions, newAnswers, false)
        clearQuizState()
      } else {
        setCurrentIndex(nextIndex)
        saveQuizState({
          username: session?.username,
          questions,
          currentIndex: nextIndex,
          answers: newAnswers,
          startedAt,
          totalDuration: QUIZ_CONFIG.duration,
        })
      }
    },
    [status, answers, currentIndex, questions, startedAt]
  )

  const handleTimerExpire = useCallback(() => {
    if (status !== 'active') return
    finishQuiz(questions, answers, true)
    clearQuizState()
  }, [status, questions, answers])

  function finishQuiz(qs, ans, timedOut) {
    const correct = ans.filter((a, i) => a !== null && a === qs[i]?.correctAnswer).length
    const answered = ans.filter((a) => a !== null).length
    const wrong = answered - correct
    const unanswered = qs.length - answered
    const score = Math.round((correct / qs.length) * 100)

    const result = {
      questions: qs,
      answers: ans,
      correct,
      wrong,
      answered,
      unanswered,
      total: qs.length,
      score,
      timedOut,
    }

    clearQuizResult()
    saveQuizResult(result)
    setStatus('finished')
  }

  return {
    questions,
    currentIndex,
    answers,
    initialTimeLeft,
    status,
    error,
    savedState,
    startNew,
    resumeQuiz,
    dismissResume,
    answerQuestion,
    handleTimerExpire,
    totalDuration: QUIZ_CONFIG.duration,
    answeredCount: answers.filter((a) => a !== null).length,
  }
}