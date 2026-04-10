import axios from 'axios'

/**
 * Extract a YouTube video ID from a URL, if present.
 * Handles both youtube.com/watch?v= and youtu.be/ formats.
 */
export function extractYouTubeId(url) {
  if (!url) return null
  const match = url.match(
    /(?:youtube\.com\/watch\?v=|youtu\.be\/)([A-Za-z0-9_-]{11})/
  )
  return match?.[1] ?? null
}

/**
 * Search YouTube Data API v3 for the first video matching a recipe title.
 * Returns the video ID string, or null if not found / quota exceeded.
 */
export async function searchYouTube(recipeTitle) {
  try {
    const { data } = await axios.get(
      'https://www.googleapis.com/youtube/v3/search',
      {
        params: {
          key: import.meta.env.VITE_YOUTUBE_KEY,
          q: `${recipeTitle} recipe`,
          type: 'video',
          maxResults: 1,
          part: 'snippet',
        },
      }
    )
    return data.items?.[0]?.id?.videoId ?? null
  } catch {
    // Quota exceeded (403) or network error — degrade gracefully
    return null
  }
}
