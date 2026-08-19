"use client";

import Image from "next/image";
import { FadeIn } from "@/components/FadeIn";

const steps = [
  {
    title: "精米（Seimai）",
    desc: "雑味の原因となるタンパク質や脂肪分を取り除くため、米の表層を削り落とします。大吟醸用の米は、元の大きさの35%になるまで丁寧に磨き上げられます。",
    img: "/images/snow.png",
  },
  {
    title: "洗米・浸漬・蒸米（Washing & Steaming）",
    desc: "精米された米を清らかな雪解け水で洗い、水分を吸わせた後、甑（こしき）で蒸し上げます。外硬内軟な理想的な蒸米を作ることが重要です。",
    img: "/images/hero.png",
  },
  {
    title: "製麹（Koji Making）",
    desc: "酒造りの心臓部。蒸米に麹菌を振りかけ、約48時間かけて麹を育てます。米のデンプンを糖に変えるための非常に繊細な工程です。",
    img: "/images/brewer.png",
  },
  {
    title: "酒母造り（Yeast Starter）",
    desc: "水、麹、蒸米、そして酵母を混ぜ合わせ、アルコール発酵の元となる元気な酵母を大量に培養します。",
    img: "/images/bottle.png",
  },
  {
    title: "もろみ造り・発酵（Fermentation）",
    desc: "酒母に水、麹、蒸米を3回に分けて加える「三段仕込み」。約1ヶ月間、雪国ならではの低温でじっくりと発酵させ、複雑で深い味わいを引き出します。",
    img: "/images/hero.png",
  },
  {
    title: "上槽（Pressing）",
    desc: "発酵を終えたもろみを搾り、清酒と酒粕に分けます。この最初の一滴こそが、私たちが追い求めてきた「究極の日本酒」です。",
    img: "/images/brewer.png",
  },
];

export default function BrewingProcess() {
  return (
    <div className="pt-24 pb-32 bg-[#F9F8F6]">
      <div className="container mx-auto px-6 max-w-5xl">
        <FadeIn>
          <div className="text-center mb-24">
            <span className="text-[#D4AF37] uppercase tracking-[0.2em] text-sm mb-4 block">The Art of Brewing</span>
            <h1 className="text-4xl md:text-5xl font-serif mb-6">酒造りの工程</h1>
            <p className="text-gray-600 max-w-2xl mx-auto">
              一滴の酒が生まれるまでには、途方もない時間と手間がかかっています。米、水、そして微生物との静かな対話から生まれる、芸術的な工程をご紹介します。
            </p>
          </div>
        </FadeIn>

        <div className="space-y-32">
          {steps.map((step, index) => (
            <div key={index} className={`flex flex-col md:flex-row gap-16 items-center ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
              <FadeIn direction={index % 2 === 0 ? "right" : "left"} className="w-full md:w-1/2">
                <div className="relative h-[400px] w-full rounded-sm overflow-hidden shadow-2xl">
                  <Image
                    src={step.img}
                    alt={step.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 text-[#2C2C2C] font-serif text-3xl w-12 h-12 flex items-center justify-center rounded-sm">
                    {index + 1}
                  </div>
                </div>
              </FadeIn>
              
              <FadeIn delay={0.2} direction={index % 2 === 0 ? "left" : "right"} className="w-full md:w-1/2 space-y-6">
                <h2 className="text-3xl font-serif text-[#2C2C2C]">{step.title}</h2>
                <p className="text-gray-600 leading-relaxed text-lg">
                  {step.desc}
                </p>
              </FadeIn>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
