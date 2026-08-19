import { FadeIn } from "@/components/FadeIn";
import Link from "next/link";

export default function JournalPage() {
  const posts = [
    {
      date: "2026年 10月",
      category: "受賞歴",
      title: "IWC2026 日本酒部門にて金賞を受賞",
      excerpt: "今年のインターナショナル・ワイン・チャレンジ（IWC）にて、私たちの純米大吟醸が名誉ある金賞を受賞したことをご報告いたします。",
    },
    {
      date: "2026年 9月",
      category: "酒造り",
      title: "今年の仕込みが始まりました",
      excerpt: "最初の雪が舞い降りる中、今シーズンの酒造りがついに始まりました。初回の精米が無事に完了しています。",
    },
    {
      date: "2026年 8月",
      category: "イベント",
      title: "東京での特別試飲会",
      excerpt: "来月、東京で限定テイスティングイベントを開催します。新しいヴィンテージの純米吟醸をお披露目する予定です。",
    }
  ];

  return (
    <div className="pt-32 pb-32 bg-[#F9F8F6] text-[#2C2C2C] min-h-screen">
      <div className="container mx-auto px-6">
        <FadeIn>
          <div className="text-center mb-20">
            <span className="text-[#D4AF37] uppercase tracking-[0.2em] text-sm mb-4 block">News & Stories</span>
            <h1 className="text-4xl md:text-5xl font-serif">お知らせ</h1>
          </div>
        </FadeIn>

        <div className="grid gap-12">
          {posts.map((post, index) => (
            <FadeIn key={index} delay={0.1 * index}>
              <Link href="#" className="group block border-b border-gray-200 pb-12 hover:border-[#D4AF37] transition-colors">
                <div className="flex flex-col md:flex-row gap-8 items-start">
                  <div className="w-full md:w-1/4">
                    <span className="text-sm text-gray-500 uppercase tracking-widest">{post.date}</span>
                    <span className="block text-xs text-[#D4AF37] uppercase tracking-widest mt-2">{post.category}</span>
                  </div>
                  <div className="w-full md:w-3/4">
                    <h2 className="text-2xl font-serif mb-4 group-hover:text-[#D4AF37] transition-colors">{post.title}</h2>
                    <p className="text-gray-600 leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>
      </div>
    </div>
  );
}
