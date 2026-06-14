// src/components/QuestionCard.jsx
import AnswerOption from './AnswerOption'

const DIFFICULTY_STYLES = {
  easy: 'bg-emerald-100 text-emerald-700',
  medium: 'bg-amber-100 text-amber-700',
  hard: 'bg-red-100 text-red-700',
}

export default function QuestionCard({ question, onAnswer, animationKey }) {
  return (
    <div
      key={animationKey}
      className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 sm:p-7 animate-fade-in"
    >
      <div className="flex flex-wrap items-center gap-2 mb-4">
        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-indigo-100 text-indigo-700">
          {question.category}
        </span>
        <span
          className={`text-xs font-semibold px-2.5 py-1 rounded-full capitalize ${
            DIFFICULTY_STYLES[question.difficulty] || 'bg-gray-100 text-gray-700'
          }`}
        >
          {question.difficulty}
        </span>
      </div>

      <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-6 leading-relaxed">
        {question.question}
      </h2>

      <div className="flex flex-col gap-3">
        {question.options.map((option, idx) => (
          <AnswerOption
            key={`${animationKey}-${idx}`}
            option={option}
            index={idx}
            onSelect={onAnswer}
          />
        ))}
      </div>
    </div>
  )
}