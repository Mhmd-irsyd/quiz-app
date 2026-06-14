// src/components/ProgressBar.jsx

export default function ProgressBar({ current, total, answered }) {
  const percent = total > 0 ? (answered / total) * 100 : 0

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-1.5 text-sm text-gray-600">
        <span className="font-medium">
          Soal {Math.min(current + 1, total)} dari {total}
        </span>
        <span>
          Terjawab: <span className="font-semibold text-indigo-600">{answered}</span> / {total}
        </span>
      </div>
      <div className="w-full h-2.5 bg-gray-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-indigo-500 transition-all duration-300 ease-out rounded-full"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  )
}