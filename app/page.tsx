import Link from 'next/link'
import GameCard from '@/components/GameCard'

export default function Home() {
  const recentGames = [
    {
      title: "燕云十六声",
      genre: "开放世界武侠",
      description: "国产武侠开放世界新作，展现了中国传统文化的独特魅力。"
    },
    {
      title: "艾尔登法环",
      genre: "魂系动作RPG",
      description: "From Software 的巅峰之作，宏大的世界观和极致的挑战性。"
    },
    {
      title: "博德之门3",
      genre: "角色扮演",
      description: "现代CRPG的新标杆，无与伦比的自由度和剧情深度。"
    }
  ]

  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-r from-primary-500 to-primary-700 text-white py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-4">
              🎮 欢迎来到 Panda 的游戏世界
            </h1>
            <p className="text-xl mb-8 text-primary-100">
              一个热爱游戏、探索虚拟世界的玩家的个人空间
            </p>
            <Link
              href="/about"
              className="inline-block bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-primary-50 transition"
            >
              了解更多关于我
            </Link>
          </div>
        </div>
      </section>

      {/* 星海迷城宣传区域 */}
      <section className="bg-gradient-to-br from-slate-800 via-slate-700 to-slate-900 py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-800/50 backdrop-blur-lg rounded-2xl p-8 md:p-12 shadow-2xl border border-slate-600/30">
            <div className="text-center text-white">
              <div className="inline-block bg-blue-500/20 text-blue-300 px-4 py-1 rounded-full text-sm font-bold mb-4 border border-blue-400/30">
                ⭐ 我们的新作
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                星海迷城
              </h2>
              <p className="text-xl md:text-2xl mb-6 text-slate-200">
                探索无尽星海，解开宇宙迷城的终极秘密
              </p>
              <p className="text-lg mb-8 text-slate-300 max-w-3xl mx-auto">
                一款融合了 Roguelike 元素与科幻叙事的太空探索游戏。
                在程序生成的星际迷宫中，每一次冒险都是全新的体验。
                精心打磨的战斗系统、丰富的装备搭配、引人入胜的剧情等你来发现。
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <button className="bg-blue-600 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-700 transition shadow-lg">
                  立即体验
                </button>
                <button className="bg-slate-700 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-slate-600 transition border-2 border-slate-500">
                  了解更多
                </button>
              </div>
              <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-slate-300">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">🌟</span>
                  <span>程序生成关卡</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl">⚔️</span>
                  <span>策略战斗系统</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl">🎨</span>
                  <span>精美赛博朋克美术</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl">📖</span>
                  <span>深度剧情探索</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
          最近在玩的游戏
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recentGames.map((game, index) => (
            <GameCard key={index} {...game} />
          ))}
        </div>
      </section>

      <section className="bg-gray-50 dark:bg-gray-800 py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              游戏不只是娱乐
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              它是艺术、是故事、是体验，更是连接世界各地玩家的桥梁。
              在这里，我分享我的游戏经历、心得和推荐。
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
