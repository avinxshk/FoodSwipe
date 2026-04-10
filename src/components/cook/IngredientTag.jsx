export default function IngredientTag({ label, onRemove }) {
  return (
    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-orange-100 text-orange-700 text-sm font-medium">
      {label}
      <button
        onClick={onRemove}
        aria-label={`Remove ${label}`}
        className="ml-1 text-orange-400 hover:text-orange-600 focus:outline-none leading-none"
      >
        ×
      </button>
    </span>
  )
}
