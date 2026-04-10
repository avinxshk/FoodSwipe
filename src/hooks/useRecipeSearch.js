import { useState, useCallback } from 'react'
import { searchRecipes } from '../api/spoonacular'

/**
 * Thin wrapper around searchRecipes that exposes loading and error state.
 * Used internally by CookContext.
 */
export function useRecipeSearch() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const search = useCallback(async ({ ingredients, maxReadyTime }) => {
    setLoading(true)
    setError(null)
    try {
      const results = await searchRecipes({ ingredients, maxReadyTime })
      return results
    } catch (err) {
      const message =
        err.response?.data?.message ?? err.message ?? 'Something went wrong.'
      setError(message)
      return []
    } finally {
      setLoading(false)
    }
  }, [])

  return { search, loading, error }
}
