import Image from "next/image";
import { FadeIn } from "@/components/FadeIn";
import Link from "next/link";

// Using a type alias to satisfy Next.js 15 route params
type Props = {
  params: Promise<{ id: string }>;
};

export default async function SakeDetailPage({ params }: Props) {
  const { id } = await params;
  
  // Simulated database lookup
  const product = {
    name: "純米大吟醸",
    category: "フルーティー・エレガント",
    description: "蔵白の最高峰。厳選された酒造好適米を35%まで磨き上げ、雪解け水でじっくりと低温発酵させました。華やかなメロンや白桃のような吟醸香と、驚くほどなめらかで透明感のある余韻が特徴です。特別な日の乾杯や、上質な白身魚のお刺身とともにお楽しみください。",
    tastingNotes: ["メロン", "白桃", "百合", "白胡椒のニュアンス"],
    specs: {
      rice: "新潟県産 五百万石 100%",
      ratio: "35%",
      smv: "+3 (やや辛口)",
      acidity: "1.3",
      alcohol: "15.5%",
    },
    image: "/images/bottle.png"
  };

  return (
    <div className="pt-32 pb-32 bg-[#F9F8F6] text-[#2C2C2C] min-h-screen">
      <div className="container mx-auto px-6">
        <Link href="/collection" className="inline-flex items-center text-sm uppercase tracking-widest text-gray-500 hover:text-[#6A4E36] mb-12 transition-colors">
          ← Back to Collection
        </Link>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          <FadeIn direction="right">
            <div className="relative h-[600px] w-full bg-[#1f1f1f] rounded-t-full flex items-center justify-center p-8">
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
              <Image
                src={product.image}
                alt={product.name}
                width={250}
                height={500}
                className="object-contain drop-shadow-2xl h-full py-12"
              />
            </div>
          </FadeIn>
          
          <div className="space-y-8">
            <FadeIn delay={0.2} direction="left">
              <span className="text-[#D4AF37] uppercase tracking-[0.2em] text-sm block mb-4">{product.category}</span>
              <h1 className="text-4xl md:text-5xl font-serif mb-6">{product.name}</h1>
              <p className="text-gray-600 leading-relaxed mb-10 text-lg">
                {product.description}
              </p>
            </FadeIn>

            <FadeIn delay={0.4} direction="left">
              <h3 className="text-xl font-serif mb-4 border-b border-gray-200 pb-2 text-[#2C2C2C]">テイスティングノート</h3>
              <div className="flex flex-wrap gap-2 mb-8">
                {product.tastingNotes.map((note) => (
                  <span key={note} className="bg-[#E5E3DF] text-[#2C2C2C] px-4 py-2 text-sm rounded-full">{note}</span>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-y-6 gap-x-8 border-t border-b border-gray-200 py-8">
                <div>
                  <span className="block text-xs uppercase tracking-widest text-gray-400 mb-1">米</span>
                  <span className="font-serif">{product.specs.rice}</span>
                </div>
                <div>
                  <span className="block text-xs uppercase tracking-widest text-gray-400 mb-1">精米歩合</span>
                  <span className="font-serif">{product.specs.ratio}</span>
                </div>
                <div>
                  <span className="block text-xs uppercase tracking-widest text-gray-400 mb-1">日本酒度</span>
                  <span className="font-serif">{product.specs.smv}</span>
                </div>
                <div>
                  <span className="block text-xs uppercase tracking-widest text-gray-400 mb-1">酸度</span>
                  <span className="font-serif">{product.specs.acidity}</span>
                </div>
                <div>
                  <span className="block text-xs uppercase tracking-widest text-gray-400 mb-1">アルコール分</span>
                  <span className="font-serif">{product.specs.alcohol}</span>
                </div>
              </div>
            </FadeIn>
            
            <FadeIn delay={0.6} direction="left">
              <div className="pt-8">
                <button className="w-full bg-[#2C2C2C] text-[#F9F8F6] hover:bg-[#D4AF37] hover:text-[#2C2C2C] py-4 uppercase tracking-widest text-sm transition-all duration-300">
                  カートに追加 - ¥5,500
                </button>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </div>
  );
}
