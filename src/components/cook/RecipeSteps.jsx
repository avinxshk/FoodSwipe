export default function RecipeSteps({ steps, fallbackUrl }) {
  if (!steps || steps.length === 0) {
    return (
      <p className="text-sm text-gray-500">
        Steps not available.{' '}
        {fallbackUrl && (
          <a
            href={fallbackUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-orange-500 underline"
          >
            View full recipe →
          </a>
        )}
      </p>
    )
  }

  return (
    <ol className="flex flex-col gap-3">
      {steps.map(({ number, step }) => (
        <li key={number} className="flex gap-3 text-sm text-gray-700">
          <span className="flex-shrink-0 w-6 h-6 rounded-full bg-orange-100 text-orange-600 font-bold text-xs flex items-center justify-center mt-0.5">
            {number}
          </span>
          <span className="leading-relaxed">{step}</span>
        </li>
      ))}
    </ol>
  )
}
