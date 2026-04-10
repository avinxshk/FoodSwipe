const OPTIONS = [
  { minutes: 15, label: '15 min' },
  { minutes: 30, label: '30 min' },
  { minutes: 45, label: '45 min' },
  { minutes: 60, label: '60+ min' },
]

export default function TimeSelector({ selected, onSelect, onNext }) {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-1">How much time do you have?</h2>
        <p className="text-gray-500 text-sm">We'll find recipes that fit your schedule.</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {OPTIONS.map(({ minutes, label }) => (
          <button
            key={minutes}
            onClick={() => onSelect(minutes)}
            className={`py-4 rounded-2xl border-2 text-base font-semibold transition-all ${
              selected === minutes
                ? 'border-orange-500 bg-orange-50 text-orange-600'
                : 'border-gray-200 bg-white text-gray-700 hover:border-orange-300'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <button
        onClick={onNext}
        disabled={selected === null}
        className="w-full py-3 rounded-2xl bg-orange-500 text-white font-semibold text-base hover:bg-orange-600 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
      >
        Find Recipes →
      </button>
    </div>
  )
}
