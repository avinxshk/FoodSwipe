import { useNavigate } from 'react-router-dom'

// react-tinder-card imported here to validate it resolves at build time
// Full implementation uses Yelp Fusion API as the restaurant data source
import 'react-tinder-card'

export default function OrderFlow() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 bg-gradient-to-b from-teal-50 to-white">
      <div className="w-full max-w-sm flex flex-col items-center gap-6 text-center">
        <div className="text-5xl">🛵</div>
        <h2 className="text-2xl font-bold text-gray-800">Order flow coming soon</h2>
        <p className="text-gray-500 text-sm">
          Tinder-style dish swiping with restaurant ratings, price, and delivery time.
          Powered by Yelp Fusion API.
        </p>
        <button
          onClick={() => navigate('/')}
          className="px-6 py-3 rounded-2xl bg-teal-500 text-white font-semibold hover:bg-teal-600 transition-colors"
        >
          ← Back to home
        </button>
      </div>
    </div>
  )
}
