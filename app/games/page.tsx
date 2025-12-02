import GameCard from '@/components/GameCard'

export default function Games() {
  const games = [
    {
      title: "塞尔达传说：王国之泪",
      genre: "开放世界",
      description: "任天堂的巅峰之作，每一个细节都充满创意，探索和创造的自由度达到了新高度。"
    },
    {
      title: "艾尔登法环",
      genre: "魂系RPG",
      description: "宫崎英高和马丁联手打造的史诗，广阔的世界和深邃的剧情让人沉迷。"
    },
    {
      title: "博德之门3",
      genre: "角色扮演",
      description: "现代CRPG的标杆，无与伦比的自由度和丰富的剧情选择，每次游玩都是不同的体验。"
    },
    {
      title: "空洞骑士",
      genre: "类银河恶魔城",
      description: "独立游戏的神作，精美的手绘风格和紧凑的关卡设计，每一帧都是艺术品。"
    },
    {
      title: "Hades",
      genre: "Roguelike",
      description: "将剧情和肉鸽完美结合，每次死亡都推进故事，让人欲罢不能。"
    },
    {
      title: "最后生还者2",
      genre: "动作冒险",
      description: "顽皮狗的野心之作，在游戏叙事上达到了新的高度，情感冲击力极强。"
    },
    {
      title: "蔚蓝山",
      genre: "平台跳跃",
      description: "完美的平台跳跃体验，高难度但公平，伴随着温暖的故事和美妙的音乐。"
    },
    {
      title: "女神异闻录5 皇家版",
      genre: "日式RPG",
      description: "风格化到极致的JRPG，酷炫的UI设计和引人入胜的日常与战斗循环。"
    },
    {
      title: "死亡搁浅",
      genre: "独特体验",
      description: "小岛秀夫的独特视角，一场关于连接的冥想之旅，玩法和主题完美契合。"
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            🎮 游戏推荐
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            这些是我个人非常喜欢并推荐的游戏，每一款都值得一试
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {games.map((game, index) => (
            <GameCard key={index} {...game} />
          ))}
        </div>

        <div className="mt-12 bg-white dark:bg-gray-800 rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            💡 选游戏的建议
          </h2>
          <ul className="space-y-3 text-gray-600 dark:text-gray-300">
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>不要只看评分，找到适合自己口味的游戏类型最重要</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>独立游戏往往能带来意想不到的惊喜，不要忽视它们</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>有些游戏需要耐心和时间去理解，不要轻易放弃</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>玩游戏最重要的是享受过程，不要被"完美主义"束缚</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}
