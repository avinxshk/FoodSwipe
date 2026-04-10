/**
 * Format minutes into a human-readable time string.
 * e.g. 90 → "1h 30m", 30 → "30 min"
 */
export function formatTime(minutes) {
  if (!minutes) return '—'
  if (minutes < 60) return `${minutes} min`
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  return m > 0 ? `${h}h ${m}m` : `${h}h`
}

/**
 * Format a serving count.
 * e.g. 4 → "4 servings", 1 → "1 serving"
 */
export function formatServings(count) {
  if (!count) return '—'
  return `${count} ${count === 1 ? 'serving' : 'servings'}`
}
