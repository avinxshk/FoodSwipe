import { useNavigate } from 'react-router-dom'

export default function Landing() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 bg-gradient-to-b from-orange-50 to-white">
      <div className="w-full max-w-sm flex flex-col items-center gap-10">
        {/* Logo */}
        <div className="text-center">
          <div className="text-5xl mb-3">🍽</div>
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">FoodSwipe</h1>
          <p className="text-gray-500 mt-2 text-base">What do you feel like today?</p>
        </div>

        {/* Choice cards */}
        <div className="w-full flex flex-col gap-4">
          <button
            onClick={() => navigate('/cook')}
            className="group w-full p-6 rounded-3xl bg-white border-2 border-gray-100 shadow-sm hover:border-orange-400 hover:shadow-md transition-all text-left"
          >
            <div className="text-3xl mb-2">🥘</div>
            <div className="font-bold text-lg text-gray-800 group-hover:text-orange-500 transition-colors">
              Cook at home
            </div>
            <div className="text-sm text-gray-400 mt-0.5">
              Tell me what you have — I'll find a recipe.
            </div>
          </button>

          <button
            onClick={() => navigate('/order')}
            className="group w-full p-6 rounded-3xl bg-white border-2 border-gray-100 shadow-sm hover:border-teal-400 hover:shadow-md transition-all text-left"
          >
            <div className="text-3xl mb-2">🛵</div>
            <div className="font-bold text-lg text-gray-800 group-hover:text-teal-500 transition-colors">
              Order delivery
            </div>
            <div className="text-sm text-gray-400 mt-0.5">
              Swipe through dishes near you.
            </div>
          </button>
        </div>
      </div>
    </div>
  )
}
