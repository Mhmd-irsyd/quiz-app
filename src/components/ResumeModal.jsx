// src/components/ResumeModal.jsx

export default function ResumeModal({ onResume, onStartNew }) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-xl max-w-sm w-full p-6 animate-fade-in">
        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-indigo-100 mb-4">
          <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h3 className="text-lg font-bold text-gray-900 mb-2">
          Kuis Belum Selesai
        </h3>
        <p className="text-sm text-gray-600 mb-6">
          Kamu punya kuis yang belum selesai sebelumnya. Apakah ingin melanjutkan dari soal terakhir, atau mulai kuis baru?
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={onStartNew}
            className="flex-1 px-4 py-2.5 rounded-xl border-2 border-gray-200 text-gray-700 font-semibold hover:bg-gray-50 transition-colors"
          >
            Mulai Baru
          </button>
          <button
            onClick={onResume}
            className="flex-1 px-4 py-2.5 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition-colors"
          >
            Lanjutkan
          </button>
        </div>
      </div>
    </div>
  )
}