// src/pages/QuizPage.jsx
import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useQuiz } from '../hooks/useQuiz'
import { useTimer } from '../hooks/useTimer'
import { useAuth } from '../hooks/useAuth'
import { clearQuizState } from '../utils/storage'
import Timer from '../components/Timer'
import ProgressBar from '../components/ProgressBar'
import QuestionCard from '../components/QuestionCard'
import ResumeModal from '../components/ResumeModal'

export default function QuizPage() {
  const navigate = useNavigate()
  const { session, logout } = useAuth()
  const [slideKey, setSlideKey] = useState(0)
  const [isSliding, setIsSliding] = useState(false)
  const pendingAnswer = useRef(null)

  const {
    questions,
    currentIndex,
    initialTimeLeft,
    status,
    error,
    savedState,
    startNew,
    resumeQuiz,
    dismissResume,
    answerQuestion,
    handleTimerExpire,
    totalDuration,
    answeredCount,
  } = useQuiz()

  // useTimer gets the seed once (on start or resume) — no sync loop
  const { timeLeft } = useTimer(
    initialTimeLeft,
    handleTimerExpire,
    status === 'active'
  )

  // Redirect when finished
  useEffect(() => {
    if (status === 'finished') {
      navigate('/result', { replace: true })
    }
  }, [status, navigate])

  // Auto-start if no saved state
  useEffect(() => {
    if (status === 'idle' && savedState === null) {
      const t = setTimeout(() => startNew(), 50)
      return () => clearTimeout(t)
    }
  }, [status, savedState, startNew])

  function handleAnswer(answer) {
    if (isSliding) return
    pendingAnswer.current = answer
    setIsSliding(true)

    setTimeout(() => {
      answerQuestion(pendingAnswer.current)
      setSlideKey((k) => k + 1)
      setIsSliding(false)
    }, 300)
  }

  // ── Loading ──
  if (status === 'loading') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-purple-50 gap-4">
        <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
        <p className="text-gray-500 font-medium">Memuat soal...</p>
      </div>
    )
  }

  // ── Error ──
  if (status === 'error') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-purple-50 gap-4 px-4">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 max-w-sm w-full text-center">
          <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-4">
            <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-lg font-bold text-gray-900 mb-2">Gagal Memuat Soal</h2>
          <p className="text-sm text-gray-500 mb-6">{error}</p>
          <button
            onClick={startNew}
            className="w-full px-4 py-2.5 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition-colors"
          >
            Coba Lagi
          </button>
        </div>
      </div>
    )
  }

  const currentQuestion = questions[currentIndex]

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      {savedState && (
        <ResumeModal onResume={resumeQuiz} onStartNew={dismissResume} />
      )}

      <div className="max-w-2xl mx-auto px-4 py-6 sm:py-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white text-sm font-bold flex items-center justify-center">
              Q
            </div>
            <span className="text-sm font-medium text-gray-600">
              Halo, <span className="text-gray-900 font-semibold">{session?.username}</span>
            </span>
          </div>
          <div className="flex items-center gap-3">
            {status === 'active' && (
              <Timer timeLeft={timeLeft} totalDuration={totalDuration} />
            )}
            <button
              onClick={() => {
                clearQuizState()
                logout()
                navigate('/login', { replace: true })
              }}
              className="text-xs text-gray-400 hover:text-gray-600 transition-colors px-2 py-1 rounded-lg hover:bg-gray-100"
            >
              Keluar
            </button>
          </div>
        </div>

        {/* Progress */}
        {status === 'active' && questions.length > 0 && (
          <div className="mb-6">
            <ProgressBar
              current={currentIndex}
              total={questions.length}
              answered={answeredCount}
            />
          </div>
        )}

        {/* Question with slide animation */}
        {status === 'active' && currentQuestion && (
          <div
            key={slideKey}
            style={{
              opacity: isSliding ? 0 : 1,
              transform: isSliding ? 'translateX(-2rem)' : 'translateX(0)',
              transition: 'opacity 300ms ease, transform 300ms ease',
            }}
          >
            <QuestionCard
              question={currentQuestion}
              onAnswer={handleAnswer}
              animationKey={slideKey}
            />
          </div>
        )}

        {/* Idle spinner */}
        {status === 'idle' && !savedState && (
          <div className="flex justify-center">
            <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
          </div>
        )}
      </div>
    </div>
  )
}