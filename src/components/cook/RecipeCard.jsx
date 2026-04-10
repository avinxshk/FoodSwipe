import { useYouTubeVideo } from '../../hooks/useYouTubeVideo'
import { formatTime, formatServings } from '../../utils/formatters'
import RecipeSteps from './RecipeSteps'
import VideoEmbed from './VideoEmbed'

export default function RecipeCard({ recipe, onNext, hasMore, onReset }) {
  const { videoId } = useYouTubeVideo(recipe)

  const steps = recipe.analyzedInstructions?.[0]?.steps ?? []
  const usedIngredients = recipe.usedIngredients ?? []
  const missedIngredients = recipe.missedIngredients ?? []

  return (
    <div className="flex flex-col gap-5">
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <h2 className="text-xl font-bold text-gray-800 leading-snug">{recipe.title}</h2>
        <button
          onClick={onReset}
          className="flex-shrink-0 text-xs text-gray-400 hover:text-gray-600 mt-1"
        >
          Start over
        </button>
      </div>

      {/* Image */}
      {recipe.image && (
        <img
          src={recipe.image}
          alt={recipe.title}
          className="w-full rounded-2xl object-cover h-48"
        />
      )}

      {/* Meta */}
      <div className="flex gap-4 text-sm text-gray-500 font-medium">
        <span>⏱ {formatTime(recipe.readyInMinutes)}</span>
        <span>🍽 {formatServings(recipe.servings)}</span>
      </div>

      {/* Ingredients match */}
      {(usedIngredients.length > 0 || missedIngredients.length > 0) && (
        <div className="flex flex-col gap-2 p-3 rounded-2xl bg-gray-50 border border-gray-100 text-sm">
          {usedIngredients.length > 0 && (
            <div>
              <span className="font-semibold text-green-600">You have: </span>
              <span className="text-gray-600">{usedIngredients.map((i) => i.name).join(', ')}</span>
            </div>
          )}
          {missedIngredients.length > 0 && (
            <div>
              <span className="font-semibold text-orange-500">You'll need: </span>
              <span className="text-gray-600">{missedIngredients.map((i) => i.name).join(', ')}</span>
            </div>
          )}
        </div>
      )}

      {/* Video */}
      <VideoEmbed videoId={videoId} />

      {/* Steps */}
      <div>
        <h3 className="text-base font-semibold text-gray-800 mb-3">Instructions</h3>
        <RecipeSteps steps={steps} fallbackUrl={recipe.sourceUrl} />
      </div>

      {/* Actions */}
      {hasMore && (
        <button
          onClick={onNext}
          className="w-full py-3 rounded-2xl border-2 border-orange-400 text-orange-500 font-semibold text-sm hover:bg-orange-50 transition-colors"
        >
          Try another recipe →
        </button>
      )}
    </div>
  )
}
