// src/pages/ResultPage.jsx
import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { loadQuizResult, clearQuizResult } from '../utils/storage'
import { useAuth } from '../hooks/useAuth'

function ScoreBadge({ score }) {
  if (score >= 80) return (
    <div className="inline-flex flex-col items-center justify-center w-28 h-28 rounded-full bg-emerald-100 border-4 border-emerald-400 mx-auto">
      <span className="text-3xl font-extrabold text-emerald-700">{score}</span>
      <span className="text-xs font-semibold text-emerald-600 uppercase tracking-wide">Skor</span>
    </div>
  )
  if (score >= 50) return (
    <div className="inline-flex flex-col items-center justify-center w-28 h-28 rounded-full bg-amber-100 border-4 border-amber-400 mx-auto">
      <span className="text-3xl font-extrabold text-amber-700">{score}</span>
      <span className="text-xs font-semibold text-amber-600 uppercase tracking-wide">Skor</span>
    </div>
  )
  return (
    <div className="inline-flex flex-col items-center justify-center w-28 h-28 rounded-full bg-red-100 border-4 border-red-400 mx-auto">
      <span className="text-3xl font-extrabold text-red-700">{score}</span>
      <span className="text-xs font-semibold text-red-600 uppercase tracking-wide">Skor</span>
    </div>
  )
}

function ReviewItem({ question, userAnswer, index }) {
  const isCorrect = userAnswer === question.correctAnswer
  const isUnanswered = userAnswer === null

  return (
    <div className={`rounded-xl border-2 p-4 ${
      isUnanswered
        ? 'border-gray-200 bg-gray-50'
        : isCorrect
        ? 'border-emerald-200 bg-emerald-50'
        : 'border-red-200 bg-red-50'
    }`}>
      <div className="flex items-start gap-2 mb-3">
        <span className={`shrink-0 inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold mt-0.5 ${
          isUnanswered
            ? 'bg-gray-200 text-gray-600'
            : isCorrect
            ? 'bg-emerald-500 text-white'
            : 'bg-red-500 text-white'
        }`}>
          {isUnanswered ? '–' : isCorrect ? '✓' : '✗'}
        </span>
        <p className="text-sm font-semibold text-gray-800 leading-snug">
          {index + 1}. {question.question}
        </p>
      </div>

      <div className="ml-8 flex flex-col gap-1.5">
        {!isUnanswered && (
          <div className="flex items-center gap-2 text-sm">
            <span className={`font-medium ${isCorrect ? 'text-emerald-700' : 'text-red-700'}`}>
              Jawabanmu:
            </span>
            <span className={`px-2 py-0.5 rounded-md text-xs font-semibold ${
              isCorrect ? 'bg-emerald-200 text-emerald-800' : 'bg-red-200 text-red-800'
            }`}>
              {userAnswer}
            </span>
          </div>
        )}
        {isUnanswered && (
          <p className="text-sm text-gray-500 italic">Tidak dijawab</p>
        )}
        {!isCorrect && (
          <div className="flex items-center gap-2 text-sm">
            <span className="font-medium text-emerald-700">Jawaban benar:</span>
            <span className="px-2 py-0.5 rounded-md text-xs font-semibold bg-emerald-200 text-emerald-800">
              {question.correctAnswer}
            </span>
          </div>
        )}
      </div>
    </div>
  )
}

export default function ResultPage() {
  const navigate = useNavigate()
  const { session, logout } = useAuth()
  // Load result ONCE synchronously via useRef so StrictMode double-invoke is safe
  const resultRef = useRef(null)
  const [result, setResult] = useState(() => {
    const data = loadQuizResult()
    resultRef.current = data
    return data
  })

  // If there's no result at all, go back to quiz — but only once
  useEffect(() => {
    if (!resultRef.current) {
      navigate('/quiz', { replace: true })
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  if (!result) return null

  const { questions, answers, correct, wrong, answered, unanswered, total, score, timedOut } = result

  const scoreLabel =
    score >= 80 ? '🎉 Luar biasa!' : score >= 50 ? '👍 Cukup baik!' : '💪 Terus berlatih!'

  function handlePlayAgain() {
    clearQuizResult()
    navigate('/quiz', { replace: true })
  }

  function handleLogout() {
    clearQuizResult()
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      <div className="max-w-2xl mx-auto px-4 py-8 sm:py-12">

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white text-sm font-bold flex items-center justify-center">
              Q
            </div>
            <span className="text-sm font-medium text-gray-600">
              <span className="text-gray-900 font-semibold">{session?.username}</span>
            </span>
          </div>
          <button
            onClick={handleLogout}
            className="text-xs text-gray-400 hover:text-gray-600 transition-colors px-2 py-1 rounded-lg hover:bg-gray-100"
          >
            Keluar
          </button>
        </div>

        {/* Score card */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8 mb-6 text-center">
          {timedOut && (
            <div className="mb-4 px-3 py-2 rounded-lg bg-amber-50 border border-amber-200 text-xs font-medium text-amber-700">
              ⏱ Waktu habis — beberapa soal tidak sempat dijawab
            </div>
          )}
          <ScoreBadge score={score} />
          <h2 className="text-xl font-bold text-gray-900 mt-4 mb-1">{scoreLabel}</h2>
          <p className="text-sm text-gray-500 mb-6">Kuis selesai</p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="rounded-xl bg-emerald-50 border border-emerald-100 p-3">
              <div className="text-2xl font-extrabold text-emerald-700">{correct}</div>
              <div className="text-xs text-emerald-600 font-medium mt-0.5">Benar</div>
            </div>
            <div className="rounded-xl bg-red-50 border border-red-100 p-3">
              <div className="text-2xl font-extrabold text-red-700">{wrong}</div>
              <div className="text-xs text-red-600 font-medium mt-0.5">Salah</div>
            </div>
            <div className="rounded-xl bg-indigo-50 border border-indigo-100 p-3">
              <div className="text-2xl font-extrabold text-indigo-700">{answered}</div>
              <div className="text-xs text-indigo-600 font-medium mt-0.5">Dijawab</div>
            </div>
            <div className="rounded-xl bg-gray-50 border border-gray-100 p-3">
              <div className="text-2xl font-extrabold text-gray-500">{unanswered}</div>
              <div className="text-xs text-gray-400 font-medium mt-0.5">Dilewat</div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3 mb-8">
          <button
            onClick={handlePlayAgain}
            className="flex-1 px-4 py-3 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition-colors shadow-sm"
          >
            Kuis Lagi
          </button>
          <button
            onClick={handleLogout}
            className="flex-1 px-4 py-3 rounded-xl border-2 border-gray-200 text-gray-700 font-semibold hover:bg-gray-50 transition-colors"
          >
            Logout
          </button>
        </div>

        {/* Review */}
        <div>
          <h3 className="text-base font-bold text-gray-900 mb-4 flex items-center gap-2">
            <span>Review Soal</span>
            <span className="text-xs font-normal text-gray-400">({total} soal)</span>
          </h3>
          <div className="flex flex-col gap-3">
            {questions.map((q, i) => (
              <ReviewItem
                key={q.id ?? i}
                question={q}
                userAnswer={answers[i] ?? null}
                index={i}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}