import Image from "next/image";
import Link from "next/link";
import { FadeIn } from "@/components/FadeIn";

export default function Home() {
  return (
    <div className="flex flex-col w-full overflow-hidden">
      {/* Cinematic Hero */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden bg-[#2C2C2C]">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-[#2C2C2C] z-10" />
          <Image
            src="/images/hero.png"
            alt="Traditional sake brewery"
            fill
            className="object-cover opacity-80"
            priority
            fetchPriority="high"
            sizes="100vw"
          />
        </div>
        
        <div className="relative z-20 text-center text-[#F9F8F6] px-6 max-w-4xl mx-auto">
          <span className="text-[#D4AF37] tracking-[0.3em] text-sm md:text-base font-semibold mb-6 block animate-fade-in-up" style={{ animationDelay: '0.2s', animationFillMode: 'both' }}>
            新潟県
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif mb-8 leading-tight animate-fade-in-up" style={{ animationDelay: '0.4s', animationFillMode: 'both' }}>
            純白の雪が育む、<br className="hidden md:block" />
            至高の一滴。
          </h1>
          <p className="text-lg md:text-xl font-light max-w-2xl mx-auto mb-12 text-gray-200 animate-fade-in-up" style={{ animationDelay: '0.6s', animationFillMode: 'both' }}>
            何世紀にもわたる伝統と、現代の精密な技術が織りなす究極の日本酒。
            新潟の厳しい冬と清らかな雪解け水が生み出す、真の味わいをご堪能ください。
          </p>
          <div className="animate-fade-in-up" style={{ animationDelay: '0.8s', animationFillMode: 'both' }}>
            <Link
              href="/collection"
              className="inline-block bg-transparent border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#2C2C2C] px-8 py-4 uppercase tracking-widest text-sm transition-all duration-300"
            >
              商品一覧を見る
            </Link>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-32 bg-[#F9F8F6] text-[#2C2C2C]">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <FadeIn direction="right">
              <div className="relative h-[600px] w-full rounded-sm overflow-hidden">
                <Image
                  src="/images/brewer.png"
                  alt="Sake pouring"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </FadeIn>
            <div className="space-y-8">
              <FadeIn delay={0.2} direction="left">
                <h2 className="text-4xl md:text-5xl font-serif leading-tight">
                  水。米。<br /> 麹。そして時間。
                </h2>
              </FadeIn>
              <FadeIn delay={0.3} direction="left">
                <p className="text-lg text-gray-600 leading-relaxed">
                  私たちの酒蔵は、新潟の雪深い山々に抱かれています。この山々からの雪解け水が、蔵白ならではの透明感のある、すっきりとした味わいを生み出します。
                </p>
              </FadeIn>
              <FadeIn delay={0.4} direction="left">
                <p className="text-lg text-gray-600 leading-relaxed">
                  地元の農家と直接契約を結び、厳選された「五百万石」を使用。米の持つ優雅な風味を引き出すため、極限まで精米を行っています。
                </p>
              </FadeIn>
              <FadeIn delay={0.5} direction="left">
                <Link
                  href="/about"
                  className="inline-flex items-center text-[#6A4E36] hover:text-[#2C2C2C] font-serif italic text-lg group transition-colors"
                >
                  私たちの物語を読む
                  <span className="ml-2 block transform group-hover:translate-x-2 transition-transform">→</span>
                </Link>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* NEW SECTION 1: Master Brewer's Message */}
      <section className="py-32 bg-[#2C2C2C] text-[#F9F8F6] relative overflow-hidden">
        <div className="absolute right-0 top-0 w-1/2 h-full opacity-20">
          <Image
             src="/images/brewer.png"
             alt="Master Brewer Background"
             fill
             className="object-cover object-right grayscale"
             sizes="50vw"
          />
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-2xl">
            <FadeIn>
              <span className="text-[#D4AF37] tracking-[0.2em] text-sm mb-4 block">杜氏からのメッセージ</span>
              <h2 className="text-4xl md:text-5xl font-serif mb-8">杜氏の想い</h2>
              <blockquote className="text-2xl font-serif leading-relaxed italic mb-8 border-l-2 border-[#D4AF37] pl-6">
                「酒造りは、自然との対話です。米の機嫌を取り、菌の声を聞く。妥協を許さない手作業だけが、真の感動を生み出すと信じています。」
              </blockquote>
              <p className="text-gray-400 mb-8">
                首席杜氏・高橋 健一
              </p>
              <Link
                href="/brewing-process"
                className="inline-block bg-transparent border border-[#F9F8F6] text-[#F9F8F6] hover:bg-[#F9F8F6] hover:text-[#2C2C2C] px-8 py-4 uppercase tracking-widest text-sm transition-all duration-300"
              >
                酒造りの工程を知る
              </Link>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Featured Collection */}
      <section className="py-32 bg-[#F9F8F6] text-[#2C2C2C]">
        <div className="container mx-auto px-6">
          <FadeIn>
            <div className="text-center mb-20">
              <span className="text-[#D4AF37] tracking-[0.2em] text-sm mb-4 block">おすすめ</span>
              <h2 className="text-4xl md:text-5xl font-serif">代表銘柄</h2>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-3 gap-10">
            {/* Product 1 */}
            <FadeIn delay={0.2}>
              <Link href="/collection/junmai-daiginjo" className="group block text-center">
                <div className="relative h-[450px] mb-8 overflow-hidden bg-[#2C2C2C] rounded-t-full flex items-center justify-center p-8">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <Image
                    src="/images/bottle.png"
                    alt="純米大吟醸"
                    width={200}
                    height={400}
                    className="object-contain transform group-hover:scale-105 transition-transform duration-700 h-full drop-shadow-2xl grayscale group-hover:grayscale-0"
                  />
                </div>
                <h3 className="text-2xl font-serif mb-2">純米大吟醸</h3>
                <p className="text-[#D4AF37] uppercase tracking-widest text-xs mb-4">精米歩合 35%</p>
                <p className="text-gray-500 text-sm max-w-xs mx-auto">華やかな吟醸香と、驚くほどなめらかで透明感のある余韻。</p>
              </Link>
            </FadeIn>

            {/* Product 2 */}
            <FadeIn delay={0.4}>
              <Link href="/collection/junmai-ginjo" className="group block text-center">
                <div className="relative h-[450px] mb-8 overflow-hidden bg-[#2C2C2C] rounded-t-full flex items-center justify-center p-8">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <Image
                    src="/images/bottle.png"
                    alt="純米吟醸"
                    width={200}
                    height={400}
                    className="object-contain transform group-hover:scale-105 transition-transform duration-700 h-full drop-shadow-2xl grayscale group-hover:grayscale-0"
                  />
                </div>
                <h3 className="text-2xl font-serif mb-2">純米吟醸</h3>
                <p className="text-[#D4AF37] uppercase tracking-widest text-xs mb-4">精米歩合 50%</p>
                <p className="text-gray-500 text-sm max-w-xs mx-auto">メロンや洋梨のようなフルーティーな香りと、美しい旨味のバランス。</p>
              </Link>
            </FadeIn>

            {/* Product 3 */}
            <FadeIn delay={0.6}>
              <Link href="/collection/tokubetsu-junmai" className="group block text-center">
                <div className="relative h-[450px] mb-8 overflow-hidden bg-[#2C2C2C] rounded-t-full flex items-center justify-center p-8">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <Image
                    src="/images/bottle.png"
                    alt="特別純米"
                    width={200}
                    height={400}
                    className="object-contain transform group-hover:scale-105 transition-transform duration-700 h-full drop-shadow-2xl grayscale group-hover:grayscale-0"
                  />
                </div>
                <h3 className="text-2xl font-serif mb-2">特別純米</h3>
                <p className="text-[#D4AF37] uppercase tracking-widest text-xs mb-4">精米歩合 60%</p>
                <p className="text-gray-500 text-sm max-w-xs mx-auto">力強くふくよかな味わい。冷酒でもお燗でもお楽しみいただけます。</p>
              </Link>
            </FadeIn>
          </div>

          <div className="text-center mt-20">
            <Link
              href="/collection"
              className="inline-block bg-[#2C2C2C] text-[#F9F8F6] hover:bg-[#D4AF37] hover:text-[#2C2C2C] px-8 py-4 uppercase tracking-widest text-sm transition-all duration-300"
            >
              全ての商品を見る
            </Link>
          </div>
        </div>
      </section>

      {/* NEW SECTION 2: Heritage & Awards */}
      <section className="py-24 bg-[#E5E3DF] text-[#2C2C2C]">
        <div className="container mx-auto px-6 text-center">
          <FadeIn>
            <h2 className="text-3xl font-serif mb-12">歴史と受賞歴</h2>
            <div className="grid md:grid-cols-4 gap-8">
              <div>
                <span className="block text-4xl font-serif text-[#D4AF37] mb-2">1892</span>
                <span className="text-sm font-semibold uppercase tracking-wider">創業年</span>
              </div>
              <div>
                <span className="block text-4xl font-serif text-[#D4AF37] mb-2">Gold</span>
                <span className="text-sm font-semibold uppercase tracking-wider">IWC 日本酒部門</span>
              </div>
              <div>
                <span className="block text-4xl font-serif text-[#D4AF37] mb-2">50+</span>
                <span className="text-sm font-semibold uppercase tracking-wider">国内外の受賞数</span>
              </div>
              <div>
                <span className="block text-4xl font-serif text-[#D4AF37] mb-2">100%</span>
                <span className="text-sm font-semibold uppercase tracking-wider">新潟県産米使用</span>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* NEW SECTION 3: Visit the Kura */}
      <section className="py-32 bg-[#2C2C2C] text-[#F9F8F6]">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <FadeIn delay={0.2} direction="right">
                <span className="text-[#D4AF37] tracking-[0.2em] text-sm block">酒蔵見学のご案内</span>
                <h2 className="text-4xl md:text-5xl font-serif leading-tight">酒蔵見学</h2>
              </FadeIn>
              <FadeIn delay={0.3} direction="right">
                <p className="text-lg text-gray-400 leading-relaxed">
                  蔵白の酒造りの息吹を直接感じてみませんか。歴史ある蔵の内部をご案内し、酒造りの工程を間近でご覧いただいた後は、併設のテイスティングルームで限定酒を含む様々な銘柄をお楽しみいただけます。
                </p>
              </FadeIn>
              <FadeIn delay={0.4} direction="right">
                <Link
                  href="/brewery"
                  className="inline-block bg-[#D4AF37] text-[#2C2C2C] hover:bg-[#F9F8F6] px-8 py-4 uppercase tracking-widest text-sm transition-all duration-300 font-semibold"
                >
                  見学を予約する
                </Link>
              </FadeIn>
            </div>
            <FadeIn direction="left">
              <div className="relative h-[500px] w-full rounded-sm overflow-hidden">
                <Image
                  src="/images/snow.png"
                  alt="Brewery in snow"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </div>
  );
}
