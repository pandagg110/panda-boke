import Link from 'next/link'

export default function GameCard({
  title,
  genre,
  description
}: {
  title: string
  genre: string
  description: string
}) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white">
          {title}
        </h3>
        <span className="text-xs bg-primary-100 text-primary-800 px-3 py-1 rounded-full">
          {genre}
        </span>
      </div>
      <p className="text-gray-600 dark:text-gray-300">
        {description}
      </p>
    </div>
  )
}
