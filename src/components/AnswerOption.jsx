// src/components/AnswerOption.jsx

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F']

export default function AnswerOption({ option, index, onSelect, disabled }) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={() => onSelect(option)}
      className="w-full text-left px-4 py-3.5 rounded-xl border-2 border-gray-200 bg-white
                 hover:border-indigo-400 hover:bg-indigo-50 active:scale-[0.99]
                 transition-all duration-150 flex items-center gap-3 group
                 disabled:opacity-50 disabled:cursor-not-allowed"
    >
      <span
        className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-100
                   text-gray-600 font-semibold text-sm group-hover:bg-indigo-500
                   group-hover:text-white transition-colors duration-150 shrink-0"
      >
        {LETTERS[index] ?? index + 1}
      </span>
      <span className="text-gray-800 group-hover:text-indigo-700 font-medium">
        {option}
      </span>
    </button>
  )
}