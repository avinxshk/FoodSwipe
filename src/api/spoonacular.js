import axios from 'axios'

const BASE = 'https://api.spoonacular.com'

/**
 * Search for recipes matching given ingredients and time constraint.
 * Uses a single complexSearch call with addRecipeInformation=true to avoid N+1 calls.
 *
 * @param {object} params
 * @param {string[]} params.ingredients
 * @param {number} params.maxReadyTime - minutes (15 | 30 | 45 | 60)
 * @returns {Promise<RecipeShape[]>}
 */
export async function searchRecipes({ ingredients, maxReadyTime }) {
  const { data } = await axios.get(`${BASE}/recipes/complexSearch`, {
    params: {
      apiKey: import.meta.env.VITE_SPOONACULAR_KEY,
      includeIngredients: ingredients.join(','),
      maxReadyTime,
      addRecipeInformation: true,
      fillIngredients: true,
      instructionsRequired: true,
      number: 5,
      sort: 'max-used-ingredients',
    },
  })
  return data.results ?? []
}
