import { useState, useEffect, useRef } from "react"
import "./index.css"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card"

const IMAGES = [
  "/image1.jpg",
  "/image2.jpg",
  "/image3.jpg",
  "/image4.jpg",
  "/image5.jpg",
]

// 活動内容のデータ
const ACTIVITIES = [
  {
    href: "/clubs",
    title: "Unity部門",
    description: "Unityやってるよ",
  },
  {
    href: "/clubs",
    title: "アプリ開発部門",
    description: "アプリ開発してるよ",
  },
  {
    href: "/clubs",
    title: "ハッカソン",
    description: "長期休業中にチーム開発してるよ",
  },
]

// プロジェクトのデータ（7つ以上あると横にスライドして次の6枚が見られます）
const PROJECTS = [
  {
    href: "/projects/portal",
    category: "Webアプリ",
    title: "サークル公式Webサイト",
    description: "サークルの活動紹介や作品公開のために制作したWebサイトです。",
  },
  {
    href: "/projects/unity-action",
    category: "Unity",
    title: "3Dアクションゲーム",
    description: "Unity部門のメンバーで協力して制作したオリジナルゲームです。",
  },
  {
    href: "/projects/timetable",
    category: "Webアプリ",
    title: "履修・時間割管理アプリ",
    description: "大学生活のスケジュール管理を楽にするために開発したツールです。",
  },
  {
    href: "/projects/discord-bot",
    category: "Bot / ツール",
    title: "部室・連絡用Discord Bot",
    description: "サークル内の連絡や勉強会のリマインドを自動化するBotです。",
  },
  {
    href: "/projects/vr-campus",
    category: "Unity / VR",
    title: "バーチャルキャンパス案内",
    description: "新入生向けに学内の様子を3D空間で体験できるコンテンツです。",
  },
  {
    href: "/projects/hackathon-app",
    category: "チーム開発",
    title: "学食混雑チェッカー",
    description: "長期休業中のハッカソンで企画・開発したWebサービスです。",
  },
  {
    href: "/projects/study-notes",
    category: "Webアプリ",
    title: "過去問・ノート共有サイト",
    description: "勉強会の資料や知識をメンバー間で共有するためのサイトです。",
  },
  {
    href: "/projects/mini-game",
    category: "Unity",
    title: "2Dパズルゲーム",
    description: "新入生向けのUnity体験会で作ったシンプルなゲーム作品です。",
  },
]

const PROJECTS_PER_PAGE = 6

function Top() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [projectPage, setProjectPage] = useState(0)
  const [isLoaded, setIsLoaded] = useState(false)
  const touchStartX = useRef(0)

  // プロジェクトを6件ずつのグループに分割
  const projectPages = []
  for (let i = 0; i < PROJECTS.length; i += PROJECTS_PER_PAGE) {
    projectPages.push(PROJECTS.slice(i, i + PROJECTS_PER_PAGE))
  }
  const totalProjectPages = projectPages.length

  // ページ表示時にタイトルをふわっと浮かび上がらせる
  useEffect(() => {
    const raf = requestAnimationFrame(() => setIsLoaded(true))
    return () => cancelAnimationFrame(raf)
  }, [])

  // メインビジュアルの5秒ごとの自動切り替え
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % IMAGES.length)
    }, 5000)

    return () => clearInterval(timer)
  }, [])

  // プロジェクトのページ切り替え
  const handlePrevProjects = () => {
    setProjectPage((prev) => (prev > 0 ? prev - 1 : totalProjectPages - 1))
  }

  const handleNextProjects = () => {
    setProjectPage((prev) => (prev + 1) % totalProjectPages)
  }

  // スマホ用の横スワイプ操作
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX
  }

  const handleTouchEnd = (e) => {
    const diff = touchStartX.current - e.changedTouches[0].clientX
    if (diff > 50 && totalProjectPages > 1) {
      handleNextProjects()
    } else if (diff < -50 && totalProjectPages > 1) {
      handlePrevProjects()
    }
  }

  return (
    <main className="w-full flex-1 bg-white text-zinc-900">
      {/* 1. メインビジュアル */}
      <section className="relative h-[80vh] min-h-[500px] max-h-[820px] w-full overflow-hidden bg-zinc-950">
        {IMAGES.map((src, index) => (
          <img
            key={src}
            src={src}
            alt={`活動風景 ${index + 1}`}
            className={`absolute inset-0 h-full w-full object-cover brightness-90 contrast-105 transition-opacity duration-1000 ease-in-out ${
              index === currentIndex ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}

        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/20" />

        <div className="relative z-10 mx-auto flex h-full max-w-6xl items-end justify-between px-6 pb-14 sm:px-8 sm:pb-20">
          {/* タイトルエリア */}
          <div
            className={`border-l-4 border-white pl-5 transition-all duration-1000 ease-out sm:border-l-[6px] sm:pl-7 ${
              isLoaded
                ? "translate-y-0 opacity-100"
                : "translate-y-6 opacity-0"
            }`}
          >
            <h1 className="text-4xl font-black leading-[1.05] tracking-tight text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.75)] sm:text-6xl md:text-7xl">
              CIST IT
              <br className="sm:hidden" /> COMMUNITY
            </h1>
            <div className="mt-4 h-1 w-16 bg-white/80 sm:mt-5 sm:w-24" />
          </div>

          {/* スライド切り替えバー */}
          <div className="hidden items-center gap-2 pb-1 sm:flex">
            {IMAGES.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                aria-label={`スライド ${index + 1}`}
                className={`h-1 transition-all duration-300 ${
                  index === currentIndex
                    ? "w-8 bg-white"
                    : "w-4 bg-white/35 hover:bg-white/70"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 2. コンテンツ全体（すべて左揃え・白背景・線なし） */}
      <div className="mx-auto max-w-6xl space-y-24 px-6 py-16 sm:px-8 sm:py-24">
        {/* サークルについて */}
        <section>
          <h2 className="mb-8 border-l-4 border-zinc-900 pl-4 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
            サークルについて
          </h2>

          <div className="space-y-6 text-lg leading-9 text-zinc-700 sm:text-xl sm:leading-relaxed">
            <p>
              CIST IT COMMUNITYは、公立千歳科学技術大学の学生を中心に活動しているIT系サークルです。
              Webサイトやアプリケーション、Unityを使ったゲーム制作など、幅広いものづくりに取り組んでいます。
            </p>
            <p>
              普段は部門ごとの活動に加えて、長期休業中のハッカソンやメンバー同士の勉強会なども開催しており、
              授業だけでは触れる機会の少ない技術やチーム開発の進め方を実践的に学んでいます。
            </p>
            <p>
              学年やプログラミング経験の有無は問いません。これからコードを書いてみたいという初心者から、
              自分の作りたいサービスを形にしたい人まで、それぞれのペースで参加できるコミュニティです。
            </p>
          </div>
        </section>

        {/* 活動内容 */}
        <section>
          <h2 className="mb-8 border-l-4 border-zinc-900 pl-4 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
            活動内容
          </h2>

          <div className="grid gap-6 sm:grid-cols-3">
            {ACTIVITIES.map((item) => (
              <a key={item.title} href={item.href || "#"} className="group block">
                <Card className="h-full rounded-sm border-zinc-200 bg-white shadow-sm transition-all group-hover:border-zinc-900 group-hover:shadow-md">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between text-lg text-zinc-900 group-hover:text-black">
                      {item.title}
                      <span className="text-sm font-normal text-zinc-400 transition-transform group-hover:translate-x-1 group-hover:text-zinc-900">
                        →
                      </span>
                    </CardTitle>
                    <CardDescription className="pt-1.5 text-zinc-600">
                      {item.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              </a>
            ))}
          </div>
        </section>

        {/* サークル長 */}
        <section>
          <h2 className="mb-8 border-l-4 border-zinc-900 pl-4 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
            サークル長
          </h2>

          <Card className="w-full rounded-sm border-zinc-200 bg-white shadow-sm">
            <CardHeader>
              <CardTitle className="text-xl text-zinc-900 sm:text-2xl">
                長屋 晴人
              </CardTitle>
              <CardDescription className="text-zinc-500">
                理工学部 情報システム工学科 2年 / 担当：Web開発・サークル運営
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4 text-base leading-8 text-zinc-700">
              <p>
                サークルの全体運営やイベントの企画、各部門のサポートなどを担当しています。
              </p>
              <p className="rounded-sm border border-zinc-200 bg-zinc-50 p-5 text-zinc-700">
                「最初はプログラミングが分からなくても大丈夫です。自分も最初は手探りでしたが、仲間と一緒に作品を作るうちにできることが増えました。興味がある人はぜひ気軽に声をかけてください！」
              </p>
            </CardContent>

            <CardFooter className="flex justify-end pt-2">
              <Button
                asChild
                className="rounded-sm bg-zinc-900 px-6 text-white shadow-md transition-all hover:bg-zinc-800 hover:shadow-lg"
              >
                <a href="/members">ほかのメンバーはこちら →</a>
              </Button>
            </CardFooter>
          </Card>
        </section>

        {/* プロジェクト */}
        <section>
          <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="border-l-4 border-zinc-900 pl-4 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
                プロジェクト
              </h2>
              <p className="mt-3 text-sm text-zinc-500 sm:text-base">
                制作しているアプリや作品の一部（クリックで詳細へ移動します）
              </p>
            </div>

            {totalProjectPages > 1 && (
              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handlePrevProjects}
                  aria-label="前の6件"
                  className="rounded-sm border-zinc-300 bg-white text-zinc-800 shadow-sm transition-all hover:border-zinc-900 hover:bg-zinc-50 hover:text-black hover:shadow"
                >
                  ← 前へ
                </Button>
                <span className="min-w-12 text-center text-xs text-zinc-500">
                  {projectPage + 1} / {totalProjectPages}
                </span>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handleNextProjects}
                  aria-label="次の6件"
                  className="rounded-sm border-zinc-300 bg-white text-zinc-800 shadow-sm transition-all hover:border-zinc-900 hover:bg-zinc-50 hover:text-black hover:shadow"
                >
                  次へ →
                </Button>
              </div>
            )}
          </div>

          <div
            className="overflow-hidden py-1"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${projectPage * 100}%)` }}
            >
              {projectPages.map((pageItems, pageIndex) => (
                <div key={pageIndex} className="w-full shrink-0 px-0.5">
                  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {pageItems.map((project) => (
                      <a
                        key={project.title}
                        href={project.href || "#"}
                        className="group block"
                      >
                        <Card className="h-full rounded-sm border-zinc-200 bg-white shadow-sm transition-all group-hover:border-zinc-900 group-hover:shadow-md">
                          <CardHeader>
                            <div className="mb-2">
                              <Badge
                                variant="secondary"
                                className="rounded-sm bg-zinc-100 font-normal text-zinc-700"
                              >
                                {project.category}
                              </Badge>
                            </div>
                            <CardTitle className="flex items-center justify-between text-lg text-zinc-900 group-hover:text-black">
                              {project.title}
                              <span className="text-sm font-normal text-zinc-400 transition-transform group-hover:translate-x-1 group-hover:text-zinc-900">
                                →
                              </span>
                            </CardTitle>
                            <CardDescription className="pt-1.5 leading-relaxed text-zinc-600">
                              {project.description}
                            </CardDescription>
                          </CardHeader>
                        </Card>
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-col items-start gap-6">
            {totalProjectPages > 1 && (
              <div className="flex items-center gap-2">
                {projectPages.map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setProjectPage(index)}
                    aria-label={`${index + 1}ページ目へ`}
                    className={`h-2 rounded-full transition-all ${
                      index === projectPage
                        ? "w-6 bg-zinc-900"
                        : "w-2 bg-zinc-300 hover:bg-zinc-400"
                    }`}
                  />
                ))}
              </div>
            )}

            <Button
              asChild
              className="rounded-sm bg-zinc-900 px-8 text-white shadow-md transition-all hover:bg-zinc-800 hover:shadow-lg"
            >
              <a href="/projects">すべてのプロジェクトを見る</a>
            </Button>
          </div>
        </section>
      </div>
    </main>
  )
}

export default Top