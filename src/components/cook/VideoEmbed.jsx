export default function VideoEmbed({ videoId }) {
  if (!videoId) return null

  return (
    <div className="rounded-2xl overflow-hidden aspect-video w-full">
      <iframe
        src={`https://www.youtube.com/embed/${videoId}`}
        title="Recipe video"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="w-full h-full"
      />
    </div>
  )
}
