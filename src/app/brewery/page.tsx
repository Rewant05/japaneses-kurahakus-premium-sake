import Image from "next/image";
import { FadeIn } from "@/components/FadeIn";

export default function Brewery() {
  return (
    <div className="pt-24 pb-32">
      <div className="container mx-auto px-6 max-w-5xl">
        <FadeIn>
          <div className="text-center mb-20">
            <span className="text-[#D4AF37] uppercase tracking-[0.2em] text-sm mb-4 block">The Kura</span>
            <h1 className="text-4xl md:text-5xl font-serif">酒蔵について</h1>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-8 mb-20">
          <FadeIn delay={0.2}>
            <div className="relative h-[600px] w-full">
              <Image
                src="/images/snow.png"
                alt="Brewery Exterior"
                fill
                className="object-cover"
              />
            </div>
          </FadeIn>
          <FadeIn delay={0.4}>
            <div className="relative h-[600px] w-full">
              <Image
                src="/images/hero.png"
                alt="Brewery Interior"
                fill
                className="object-cover"
              />
            </div>
          </FadeIn>
        </div>

        <div className="max-w-3xl mx-auto space-y-8 text-lg text-gray-600 leading-relaxed text-center">
          <FadeIn>
            <p>
              私たちの酒蔵（Kura）は、1892年の創業以来、新潟の地に深く根ざしています。太い杉の梁と土壁で作られた伝統的な蔵は、激しい気温の変化から内部を守り、酒造りに最適な安定した環境を提供し続けています。
            </p>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p>
              蔵の中に入ると、心地よい杉の香りと、発酵中のもろみが放つ甘くフルーティーな香りに包まれます。柱の一つ一つに、百年にわたる酒造りの歴史と、何世代もの蔵人たちの情熱が染み込んでいます。
            </p>
          </FadeIn>
          <FadeIn delay={0.4}>
            <p>
              私たちは、この歴史的な空間を大切に守りながらも、最新の衛生管理と温度管理設備を導入し、伝統と最新技術が調和した「現代のプレミアム酒蔵」として進化を続けています。
            </p>
          </FadeIn>
        </div>
      </div>
    </div>
  );
}
