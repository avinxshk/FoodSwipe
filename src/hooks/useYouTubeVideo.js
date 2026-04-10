import { useState, useEffect, useRef } from 'react'
import { extractYouTubeId, searchYouTube } from '../api/youtube'

// Module-level cache so re-rendering RecipeCard doesn't re-fetch
const cache = new Map()

/**
 * Resolves a YouTube video ID for a given recipe using this decision tree:
 * 1. Extract from recipe.sourceUrl if it contains a YouTube link
 * 2. Check recipe.videoUrl (available on some Spoonacular plans)
 * 3. Fall back to YouTube Data API search
 * 4. Return null if nothing found (VideoEmbed won't render)
 */
export function useYouTubeVideo(recipe) {
  const [videoId, setVideoId] = useState(null)
  const [loading, setLoading] = useState(false)
  const isMounted = useRef(true)

  useEffect(() => {
    isMounted.current = true
    return () => {
      isMounted.current = false
    }
  }, [])

  useEffect(() => {
    if (!recipe) return

    const cacheKey = recipe.id

    if (cache.has(cacheKey)) {
      setVideoId(cache.get(cacheKey))
      return
    }

    // Step 1: sourceUrl contains YouTube link
    const fromSource = extractYouTubeId(recipe.sourceUrl)
    if (fromSource) {
      cache.set(cacheKey, fromSource)
      setVideoId(fromSource)
      return
    }

    // Step 2: Spoonacular videoUrl field
    const fromVideoUrl = extractYouTubeId(recipe.videoUrl)
    if (fromVideoUrl) {
      cache.set(cacheKey, fromVideoUrl)
      setVideoId(fromVideoUrl)
      return
    }

    // Step 3: YouTube Data API search
    setLoading(true)
    searchYouTube(recipe.title).then((id) => {
      if (!isMounted.current) return
      cache.set(cacheKey, id)
      setVideoId(id)
      setLoading(false)
    })
  }, [recipe?.id])

  return { videoId, loading }
}
