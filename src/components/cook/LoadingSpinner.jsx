export default function LoadingSpinner({ message = 'Finding recipes…' }) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-16">
      <div className="w-12 h-12 border-4 border-orange-200 border-t-orange-500 rounded-full animate-spin" />
      <p className="text-gray-500 text-sm font-medium">{message}</p>
    </div>
  )
}
