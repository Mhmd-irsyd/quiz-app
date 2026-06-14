// src/components/Timer.jsx
import { formatTime } from '../hooks/useTimer.js'

export default function Timer({ timeLeft, totalDuration }) {
  let colorClass = 'bg-emerald-100 text-emerald-700 border-emerald-300'
  let pulse = false

  if (timeLeft < 30) {
    colorClass = 'bg-red-100 text-red-700 border-red-300'
    pulse = true
  } else if (timeLeft <= 60) {
    colorClass = 'bg-amber-100 text-amber-700 border-amber-300'
  }

  const percent = totalDuration > 0 ? (timeLeft / totalDuration) * 100 : 0

  return (
    <div className="flex flex-col items-end gap-1">
      <div
        className={`flex items-center gap-2 px-3 py-1.5 rounded-full border font-mono font-semibold text-sm sm:text-base ${colorClass} ${
          pulse ? 'animate-pulse-fast' : ''
        }`}
      >
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        {formatTime(timeLeft)}
      </div>
      <div className="w-24 sm:w-32 h-1.5 bg-gray-200 rounded-full overflow-hidden">
        <div
          className={`h-full transition-all duration-1000 ${
            timeLeft < 30
              ? 'bg-red-500'
              : timeLeft <= 60
              ? 'bg-amber-500'
              : 'bg-emerald-500'
          }`}
          style={{ width: `${Math.max(0, Math.min(100, percent))}%` }}
        />
      </div>
    </div>
  )
}