import { createContext, useContext, useReducer, useCallback } from 'react'
import { useRecipeSearch } from '../hooks/useRecipeSearch'

const CookContext = createContext(null)

const initialState = {
  step: 'ingredients', // 'ingredients' | 'time' | 'loading' | 'results' | 'error'
  ingredients: [],
  maxReadyTime: null,
  recipes: [],
  currentIndex: 0,
  error: null,
}

function reducer(state, action) {
  switch (action.type) {
    case 'SET_INGREDIENTS':
      return { ...state, ingredients: action.payload }
    case 'SET_TIME':
      return { ...state, maxReadyTime: action.payload }
    case 'GO_TO_TIME':
      return { ...state, step: 'time' }
    case 'LOADING':
      return { ...state, step: 'loading', error: null }
    case 'RESULTS':
      return { ...state, step: 'results', recipes: action.payload, currentIndex: 0 }
    case 'ERROR':
      return { ...state, step: 'error', error: action.payload }
    case 'NEXT_RECIPE':
      return { ...state, currentIndex: Math.min(state.currentIndex + 1, state.recipes.length - 1) }
    case 'RESET':
      return { ...initialState }
    default:
      return state
  }
}

export function CookProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState)
  const { search } = useRecipeSearch()

  const setIngredients = useCallback((list) => {
    dispatch({ type: 'SET_INGREDIENTS', payload: list })
  }, [])

  const goToTime = useCallback(() => {
    dispatch({ type: 'GO_TO_TIME' })
  }, [])

  const setMaxReadyTime = useCallback((minutes) => {
    dispatch({ type: 'SET_TIME', payload: minutes })
  }, [])

  const submitSearch = useCallback(
    async (ingredients, maxReadyTime) => {
      dispatch({ type: 'LOADING' })
      const results = await search({ ingredients, maxReadyTime })
      if (results.length === 0) {
        dispatch({
          type: 'ERROR',
          payload: 'No recipes found. Try different ingredients or a longer time.',
        })
      } else {
        dispatch({ type: 'RESULTS', payload: results })
      }
    },
    [search]
  )

  const nextRecipe = useCallback(() => {
    dispatch({ type: 'NEXT_RECIPE' })
  }, [])

  const reset = useCallback(() => {
    dispatch({ type: 'RESET' })
  }, [])

  return (
    <CookContext.Provider
      value={{ ...state, setIngredients, goToTime, setMaxReadyTime, submitSearch, nextRecipe, reset }}
    >
      {children}
    </CookContext.Provider>
  )
}

export function useCook() {
  const ctx = useContext(CookContext)
  if (!ctx) throw new Error('useCook must be used inside <CookProvider>')
  return ctx
}
