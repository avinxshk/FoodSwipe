import { useNavigate } from 'react-router-dom'
import { CookProvider, useCook } from '../context/CookContext'
import IngredientInput from '../components/cook/IngredientInput'
import TimeSelector from '../components/cook/TimeSelector'
import LoadingSpinner from '../components/cook/LoadingSpinner'
import RecipeCard from '../components/cook/RecipeCard'

function CookFlowInner() {
  const navigate = useNavigate()
  const {
    step,
    ingredients,
    maxReadyTime,
    recipes,
    currentIndex,
    error,
    setIngredients,
    goToTime,
    setMaxReadyTime,
    submitSearch,
    nextRecipe,
    reset,
  } = useCook()

  function addIngredient(value) {
    if (!ingredients.includes(value)) {
      setIngredients([...ingredients, value])
    }
  }

  function removeIngredient(value) {
    setIngredients(ingredients.filter((i) => i !== value))
  }

  function handleFindRecipes() {
    submitSearch(ingredients, maxReadyTime)
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-start px-6 pt-10 pb-16 bg-gradient-to-b from-orange-50 to-white">
      <div className="w-full max-w-sm flex flex-col gap-6">
        {/* Back button */}
        <button
          onClick={() => navigate('/')}
          className="self-start text-sm text-gray-400 hover:text-gray-600 transition-colors"
        >
          ← Back
        </button>

        {/* Step: ingredients */}
        {step === 'ingredients' && (
          <IngredientInput
            ingredients={ingredients}
            onAdd={addIngredient}
            onRemove={removeIngredient}
            onNext={goToTime}
          />
        )}

        {/* Step: time */}
        {step === 'time' && (
          <TimeSelector
            selected={maxReadyTime}
            onSelect={setMaxReadyTime}
            onNext={handleFindRecipes}
          />
        )}

        {/* Step: loading */}
        {step === 'loading' && <LoadingSpinner />}

        {/* Step: results */}
        {step === 'results' && recipes.length > 0 && (
          <RecipeCard
            recipe={recipes[currentIndex]}
            onNext={nextRecipe}
            hasMore={currentIndex < recipes.length - 1}
            onReset={reset}
          />
        )}

        {/* Step: error */}
        {step === 'error' && (
          <div className="flex flex-col items-center gap-4 py-10 text-center">
            <div className="text-4xl">😕</div>
            <p className="text-gray-600 text-sm">{error}</p>
            <button
              onClick={reset}
              className="px-6 py-2.5 rounded-2xl bg-orange-500 text-white font-semibold text-sm hover:bg-orange-600 transition-colors"
            >
              Try again
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default function CookFlow() {
  return (
    <CookProvider>
      <CookFlowInner />
    </CookProvider>
  )
}
