import Image from "next/image";
import { FadeIn } from "@/components/FadeIn";

export default function AboutPage() {
  return (
    <div className="pt-24 pb-32 bg-[#F9F8F6] text-[#2C2C2C] min-h-screen">
      <div className="container mx-auto px-6">
        <FadeIn>
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-[#D4AF37] uppercase tracking-[0.2em] text-sm mb-4 block">Our Story</span>
            <h1 className="text-4xl md:text-5xl font-serif">蔵白について</h1>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-16 items-center mb-32">
          <FadeIn direction="right">
            <div className="relative h-[500px] w-full">
              <Image
                src="/images/snow.png"
                alt="Niigata snow landscape"
                fill
                className="object-cover rounded-sm grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
          </FadeIn>
          <div className="space-y-6">
            <FadeIn delay={0.2} direction="left">
              <h2 className="text-3xl font-serif">雪国の恵み</h2>
            </FadeIn>
            <FadeIn delay={0.3} direction="left">
              <p className="text-gray-600 leading-relaxed">
                新潟県は日本有数の豪雪地帯として知られています。この厳しい冬が空気を浄化し、酒造りに最適な低温環境を作り出します。そして何より、山々に降り積もった雪が豊かな雪解け水となり、私たちの酒造りの命である清らかな軟水をもたらしてくれます。
              </p>
            </FadeIn>
            <FadeIn delay={0.4} direction="left">
              <p className="text-gray-600 leading-relaxed">
                蔵白（KURAHAKU）の「白」は、この新潟の「純白の雪」と「澄み切った水」、そして妥協のない「純粋な酒造り」への姿勢を表しています。
              </p>
            </FadeIn>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-6 md:order-1 order-2">
            <FadeIn delay={0.2} direction="right">
              <h2 className="text-3xl font-serif">伝統と革新の融合</h2>
            </FadeIn>
            <FadeIn delay={0.3} direction="right">
              <p className="text-gray-600 leading-relaxed">
                熟練の蔵人たちが持つ何世代にもわたる勘と経験。私たちはその伝統技術に深い敬意を払いながらも、現代の温度管理技術やデータ分析を取り入れています。これにより、毎年安定した最高品質の酒を生み出すことができるのです。
              </p>
            </FadeIn>
            <FadeIn delay={0.4} direction="right">
              <p className="text-gray-600 leading-relaxed">
                私たちは単なる酒蔵ではありません。日本酒という伝統文化を、現代のライフスタイルに寄り添うプレミアムな体験として再構築し、世界中へお届けしています。
              </p>
            </FadeIn>
          </div>
          <FadeIn direction="left" className="md:order-2 order-1">
            <div className="relative h-[500px] w-full">
              <Image
                src="/images/brewer.png"
                alt="Master brewer at work"
                fill
                className="object-cover rounded-sm grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
          </FadeIn>
        </div>
      </div>
    </div>
  );
}
