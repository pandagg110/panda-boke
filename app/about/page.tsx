export default function About() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-primary-500 to-primary-700 px-8 py-12 text-center">
            <div className="text-6xl mb-4">🐼</div>
            <h1 className="text-4xl font-bold text-white mb-2">
              你好，我是 Panda
            </h1>
            <p className="text-primary-100 text-lg">
              一个沉浸在像素与多边形世界中的游戏探索者
            </p>
          </div>

          <div className="px-8 py-10">
            <section className="mb-10">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                关于我
              </h2>
              <div className="text-gray-600 dark:text-gray-300 space-y-4">
                <p>
                  游戏对我来说，不仅仅是打发时间的娱乐，更是一种艺术形式、一种叙事媒介，
                  以及通往无数奇幻世界的大门。从8位像素的经典游戏，到令人惊叹的现代3A大作，
                  我享受每一次按下开始键的旅程。
                </p>
                <p>
                  我喜欢深入研究游戏的机制、故事和设计哲学。无论是《黑魂》系列的硬核挑战，
                  还是独立游戏中的创意火花，每款游戏都能带给我不同的体验和感悟。
                </p>
              </div>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                我的游戏品味
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-primary-50 dark:bg-gray-700 rounded-lg p-5">
                  <h3 className="font-semibold text-primary-700 dark:text-primary-300 mb-2">
                    🗡️ 动作/冒险
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    从《塞尔达》的探索到《战神》的史诗，我热爱那些能让人沉浸其中的冒险。
                  </p>
                </div>

                <div className="bg-primary-50 dark:bg-gray-700 rounded-lg p-5">
                  <h3 className="font-semibold text-primary-700 dark:text-primary-300 mb-2">
                    🎯 硬核游戏
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    魂系列、肉鸽、高难度平台跳跃——挑战越大，成就感越强。
                  </p>
                </div>

                <div className="bg-primary-50 dark:bg-gray-700 rounded-lg p-5">
                  <h3 className="font-semibold text-primary-700 dark:text-primary-300 mb-2">
                    📖 剧情驱动
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    优秀的叙事能够触动人心，《最后生还者》《底特律》都是我的最爱。
                  </p>
                </div>

                <div className="bg-primary-50 dark:bg-gray-700 rounded-lg p-5">
                  <h3 className="font-semibold text-primary-700 dark:text-primary-300 mb-2">
                    🎨 独立佳作
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    《空洞骑士》《蔚蓝山》《Hades》——独立游戏中藏着无限的创意。
                  </p>
                </div>
              </div>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                我玩游戏的平台
              </h2>
              <div className="flex flex-wrap gap-3">
                <span className="bg-gray-200 dark:bg-gray-700 px-4 py-2 rounded-full text-gray-700 dark:text-gray-300">
                  PC / Steam
                </span>
                <span className="bg-gray-200 dark:bg-gray-700 px-4 py-2 rounded-full text-gray-700 dark:text-gray-300">
                  Nintendo Switch
                </span>
                <span className="bg-gray-200 dark:bg-gray-700 px-4 py-2 rounded-full text-gray-700 dark:text-gray-300">
                  PlayStation
                </span>
                <span className="bg-gray-200 dark:bg-gray-700 px-4 py-2 rounded-full text-gray-700 dark:text-gray-300">
                  Xbox
                </span>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                为什么做这个博客
              </h2>
              <div className="text-gray-600 dark:text-gray-300 space-y-4">
                <p>
                  我想创建一个空间，在这里可以分享我对游戏的热爱，记录那些令人难忘的游戏体验，
                  也希望能够帮助其他玩家发现更多精彩的游戏。
                </p>
                <p>
                  如果你也是一个游戏爱好者，希望我们能在这里产生共鸣。
                  游戏的世界很大，让我们一起探索！
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}
