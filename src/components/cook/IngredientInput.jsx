import { useState } from 'react'
import IngredientTag from './IngredientTag'

export default function IngredientInput({ ingredients, onAdd, onRemove, onNext }) {
  const [inputValue, setInputValue] = useState('')

  function commit(raw) {
    const value = raw.trim().replace(/,+$/, '').trim()
    if (value) onAdd(value)
    setInputValue('')
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault()
      commit(inputValue)
    } else if (e.key === 'Backspace' && inputValue === '' && ingredients.length > 0) {
      onRemove(ingredients[ingredients.length - 1])
    }
  }

  function handleBlur() {
    if (inputValue.trim()) commit(inputValue)
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-1">What's in your fridge?</h2>
        <p className="text-gray-500 text-sm">Type an ingredient and press Enter or comma to add it.</p>
      </div>

      <div className="min-h-[56px] flex flex-wrap gap-2 p-3 border-2 border-gray-200 rounded-2xl focus-within:border-orange-400 transition-colors bg-white">
        {ingredients.map((ing) => (
          <IngredientTag key={ing} label={ing} onRemove={() => onRemove(ing)} />
        ))}
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={handleBlur}
          placeholder={ingredients.length === 0 ? 'e.g. chicken, garlic, lemon…' : ''}
          className="flex-1 min-w-[140px] outline-none text-sm bg-transparent placeholder-gray-400"
        />
      </div>

      <button
        onClick={onNext}
        disabled={ingredients.length === 0}
        className="w-full py-3 rounded-2xl bg-orange-500 text-white font-semibold text-base hover:bg-orange-600 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
      >
        Next →
      </button>
    </div>
  )
}
