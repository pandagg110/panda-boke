import Link from 'next/link'

export default function Navbar() {
  return (
    <nav className="bg-white dark:bg-gray-900 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="text-2xl font-bold text-primary-600">
              🐼 Panda
            </Link>
          </div>

          <div className="flex items-center space-x-8">
            <Link
              href="/"
              className="text-gray-700 dark:text-gray-200 hover:text-primary-600 transition"
            >
              首页
            </Link>
            <Link
              href="/about"
              className="text-gray-700 dark:text-gray-200 hover:text-primary-600 transition"
            >
              关于我
            </Link>
            <Link
              href="/games"
              className="text-gray-700 dark:text-gray-200 hover:text-primary-600 transition"
            >
              游戏推荐
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}
